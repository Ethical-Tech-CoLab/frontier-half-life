// SWE-Bench Pro per-task extract (SRC-036). Scores the bucket artifact from tools/fetch-swebench-pro.mjs
// with the v1 rule in scaleapi/SWE-bench_Pro-os swe_bench_pro_eval.py (lines 555-558): a task is resolved
// when every FAIL_TO_PASS and PASS_TO_PASS test is PASSED in its test report. The lists are taken from the
// Hugging Face dataset as it stood on the run dates (tools/fetch-swebench-pro-dataset.py). Every bucket run is
// scored the same way; the maintainers' own per-task files (GitHub, nine runs) are kept beside it as a check.
// Writes data/raw/swebench-pro/{tasks,runs,per-task}.csv, github-eval-results/, MANIFEST.csv.
// Run: node tools/score-swebench-pro.mjs --fetch <bucket artifact dir> --hf <dataset artifact dir>
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const REPO = 'scaleapi/SWE-bench_Pro-os';
export const COMMIT = '66f92766bba642462d4bbe5479e83f91f9211862';
export const OFFICIAL_RUNS = ['claude-45sonnet-10132025', 'claude-4sonnet-10132025', 'claude-opus-4-1-paper', 'claude-sonnet-4-paper',
  'gemini-2-5-pro-preview-paper', 'gpt-4o-paper', 'gpt-5-250-turns-10132025', 'gptoss-paper', 'kimi-k2-instruct-10132025'];
// Hugging Face ScaleAI/SWE-bench_Pro: head from 2025-09-25 until 2026-02-09, so in force on every run date.
// Its README config loads external_hf_v2.csv as the test split.
export const AS_RUN = { commit: '9c13b199fe', file: 'external_hf_v2.csv', sha256: '5b3d3e1d0e5440cf63f0a4b0b1cdc61abfa1fa393f0b13b326f0d68fd5b0c2d3' };
// v1 config after the 2026-02-09 removal of outdated tests (HF commit 2d52cb3df9, data/v1).
export const CURRENT = { commit: '2d52cb3df9', file: 'data/v1/test-00000-of-00001.parquet', sha256: 'c8cd7115496ad4e9a8b21d088cef576a65bf821bb542b24336f13f714cef13f8' };
const OUT = new URL('../data/raw/swebench-pro/', import.meta.url);
const raw = (path) => `https://raw.githubusercontent.com/${REPO}/${COMMIT}/${path}`;

// Python list literal of strings, as evaluated by the official scorer (eval on the CSV field).
export function pyList(text) {
  const out = [];
  let i = 0;
  const skip = () => { while (/\s/.test(text[i] ?? '')) i += 1; };
  skip();
  if (text[i] !== '[') throw new Error(`not a list: ${text.slice(0, 40)}`);
  i += 1;
  const escapes = { n: '\n', t: '\t', r: '\r', '\\': '\\', "'": "'", '"': '"', 0: '\0' };
  for (;;) {
    skip();
    if (text[i] === ']') return out;
    if (text[i] === ',') { i += 1; continue; }
    const quote = text[i];
    if (quote !== '"' && quote !== "'") throw new Error(`unexpected ${text.slice(i, i + 20)}`);
    i += 1;
    let value = '';
    while (text[i] !== quote) {
      if (i >= text.length) throw new Error('unterminated string');
      if (text[i] === '\\') {
        const c = text[i + 1];
        if (c === 'x' || c === 'u') {
          const width = c === 'x' ? 2 : 4;
          value += String.fromCharCode(parseInt(text.substr(i + 2, width), 16));
          i += 2 + width;
        } else {
          value += c in escapes ? escapes[c] : `\\${c}`;
          i += 2;
        }
      } else value += text[i++];
    }
    i += 1;
    out.push(value);
  }
}

export const testList = (value) => (Array.isArray(value) ? value : typeof value === 'string' && value.trim() ? pyList(value) : []);

// Official rule; an unreadable report, or none, is unresolved (the scorer records False on exceptions).
export function resolvedFrom(report, required) {
  if (!report || !Array.isArray(report.tests)) return false;
  const passed = new Set(report.tests.filter((test) => test.status === 'PASSED').map((test) => test.name));
  return required.every((name) => passed.has(name));
}

const option = (name) => {
  const at = process.argv.indexOf(`--${name}`);
  return at > -1 ? process.argv[at + 1] : null;
};
const sha256 = (data) => createHash('sha256').update(data).digest('hex');
const exists = (path) => access(path).then(() => true, () => false);
const cell = (value) => { const text = String(value ?? ''); return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text; };
const toCsv = (rows) => `${Object.keys(rows[0]).join(',')}\n${rows.map((row) => Object.values(row).map(cell).join(',')).join('\n')}\n`;
const tsv = (text) => { const [head, ...lines] = text.trim().split('\n'); const keys = head.split('\t'); return lines.map((line) => Object.fromEntries(line.split('\t').map((v, i) => [keys[i], v]))); };

async function get(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

async function lists(hf, pin) {
  const file = join(hf, 'files', `${pin.sha256}.jsonl`);
  const rows = (await readFile(file, 'utf8')).trim().split('\n').map((line) => JSON.parse(line));
  return new Map(rows.map((row) => [row.instance_id, [...testList(row.fail_to_pass), ...testList(row.pass_to_pass)]]));
}

async function main() {
  const fetchDir = option('fetch');
  const hf = option('hf');
  if (!fetchDir || !hf) throw new Error('usage: node tools/score-swebench-pro.mjs --fetch DIR --hf DIR');
  const history = JSON.parse(await readFile(join(hf, 'history.json'), 'utf8'));
  for (const pin of [AS_RUN, CURRENT]) {
    const commit = history.commits.find((c) => c.commit.startsWith(pin.commit));
    if (!commit?.files.some((f) => f.path === pin.file && f.sha256 === pin.sha256)) throw new Error(`dataset pin not found: ${pin.commit} ${pin.file}`);
  }
  const asRun = await lists(hf, AS_RUN);
  const current = await lists(hf, CURRENT);

  const manifest = [];
  const keep = async (path, data, source) => {
    await mkdir(new URL('.', new URL(path, OUT)), { recursive: true });
    await writeFile(new URL(path, OUT), data);
    manifest.push({ path, sha256: sha256(data), bytes: data.length, source });
  };

  const meta = new Map((await get(raw('helper_code/sweap_eval_full_v2.jsonl'))).toString('utf8').trim().split('\n').map((line) => JSON.parse(line)).map((row) => [row.instance_id, row]));
  const tree = JSON.parse((await get(`https://api.github.com/repos/${REPO}/git/trees/${COMMIT}?recursive=1`)).toString('utf8'));
  const v2 = new Set(tree.tree.map((entry) => entry.path.match(/^v2\/tasks\/([^/]+)\//)?.[1]).filter(Boolean));
  const hard = new Set((await get(raw('v2/hard51_ids.txt'))).toString('utf8').split(/\s+/).filter(Boolean));
  const ids = [...asRun.keys()].sort();
  if (ids.length !== 731 || ids.some((id) => !meta.has(id) || !current.has(id))) throw new Error('task sets disagree');
  const tasks = ids.map((id) => ({ instance_id: id, repo: meta.get(id).repo, created_at: meta.get(id).created_at, in_v2: v2.has(id), hard51: hard.has(id),
    tests_as_run: asRun.get(id).length, tests_current: current.get(id).length }));
  await keep('tasks.csv', Buffer.from(toCsv(tasks)), `${raw('helper_code/sweap_eval_full_v2.jsonl')}; HF ScaleAI/SWE-bench_Pro ${AS_RUN.commit} ${AS_RUN.file} and ${CURRENT.commit} ${CURRENT.file}; v2/tasks and v2/hard51_ids.txt at ${COMMIT}`);

  const official = {};
  for (const run of OFFICIAL_RUNS) {
    const body = await get(raw(`traj/${run}/eval_results.json`));
    official[run] = JSON.parse(body.toString('utf8'));
    await keep(`github-eval-results/${run}.json`, body, raw(`traj/${run}/eval_results.json`));
  }

  const outputs = new Map(tsv(await readFile(join(fetchDir, 'outputs.tsv'), 'utf8')).map((row) => [row.key, row]));
  const trajectories = (await readFile(join(fetchDir, 'trajectories.jsonl'), 'utf8')).trim().split('\n').map((line) => JSON.parse(line));
  const bucketRuns = [...new Set(trajectories.map((t) => t.run))].sort();
  const perTask = [];
  const runs = [];
  for (const run of [...new Set([...bucketRuns, ...OFFICIAL_RUNS])].sort()) {
    const trajs = new Map(trajectories.filter((t) => t.run === run && asRun.has(t.instance_id)).map((t) => [t.instance_id, t]));
    const reportDir = (await exists(join(fetchDir, 'outputs', run, 'eval'))) ? 'eval' : 'output';
    const off = official[run] ?? null;
    const attempted = ids.filter((id) => trajs.has(id) || (off && id in off));
    let flips = 0;
    const rows = [];
    for (const id of attempted) {
      const key = `swe-bench-pro/${run}/${reportDir}/${id}/_output.json`;
      const listed = outputs.get(key);
      let report = null;
      let status = trajs.size ? 'absent' : '';
      if (listed) {
        try {
          report = JSON.parse(await readFile(join(fetchDir, 'outputs', run, reportDir, id, '_output.json'), 'utf8'));
          status = 'present';
        } catch {
          status = 'unreadable';
        }
      }
      const resolved = trajs.size ? resolvedFrom(report, asRun.get(id)) : null;
      if (trajs.size && resolvedFrom(report, current.get(id)) !== resolved) flips += 1;
      const t = trajs.get(id);
      const stats = t?.model_stats ?? {};
      rows.push({ run, instance_id: id, trajectory: t ? 'yes' : 'no', report: status, report_sha256: listed?.sha256 ?? '',
        resolved: resolved === null ? '' : Number(resolved), official: off && id in off ? Number(off[id]) : '',
        exit_status: t?.exit_status ?? '', api_calls: stats.api_calls ?? '', tokens_sent: stats.tokens_sent ?? '', tokens_received: stats.tokens_received ?? '',
        logged_cost_usd: stats.instance_cost === undefined ? '' : Number(stats.instance_cost.toFixed(6)), call_limit: t?.model?.per_instance_call_limit ?? '' });
    }
    perTask.push(...rows);
    const count = (values) => {
      const tally = {};
      for (const value of values) tally[value] = (tally[value] ?? 0) + 1;
      const keys = Object.keys(tally);
      return keys.length > 1 ? keys.map((key) => `${key} (${tally[key]})`).join('; ') : keys[0] ?? '';
    };
    const tl = [...trajs.values()];
    const both = rows.filter((r) => r.resolved !== '' && r.official !== '');
    const sum = (key) => tl.reduce((total, t) => total + (t.model_stats?.[key] ?? 0), 0);
    const dates = tl.map((t) => t.last_modified.slice(0, 10)).sort();
    runs.push({ run, bucket: trajs.size ? 'yes' : 'no', official_file: off ? 'yes' : 'no',
      model_recorded: count(tl.map((t) => t.model?.name ?? '')), call_limit: count(tl.map((t) => t.model?.per_instance_call_limit ?? '')),
      cost_limit_usd: count(tl.map((t) => t.model?.per_instance_cost_limit ?? '')),
      reasoning_effort: count(tl.map((t) => t.model?.completion_kwargs?.reasoning_effort ?? 'default')),
      run_date: dates.length ? (dates[0] === dates.at(-1) ? dates[0] : `${dates[0]}..${dates.at(-1)}`) : '',
      trajectories: trajs.size, reports: rows.filter((r) => r.report === 'present').length,
      resolved: trajs.size ? rows.filter((r) => r.resolved === 1).length : '', flips_with_current_lists: trajs.size ? flips : '',
      official_tasks: off ? Object.keys(off).filter((id) => asRun.has(id)).length : '', official_resolved: off ? Object.keys(off).filter((id) => asRun.has(id) && off[id]).length : '',
      official_extra_ids: off ? Object.keys(off).filter((id) => !asRun.has(id)).length : '',
      agree: both.length ? both.filter((r) => r.resolved === r.official).length : '', disagree: both.length ? both.filter((r) => r.resolved !== r.official).length : '',
      logged_cost_usd: trajs.size ? Number(sum('instance_cost').toFixed(2)) : '', tokens_sent: trajs.size ? sum('tokens_sent') : '', tokens_received: trajs.size ? sum('tokens_received') : '' });
  }
  await keep('runs.csv', Buffer.from(toCsv(runs)), 'derived: bucket artifact (trajectories.jsonl, outputs.tsv) and GitHub eval_results.json');
  await keep('per-task.csv', Buffer.from(toCsv(perTask)), 'derived: bucket test reports scored with the as-run test lists; official column from GitHub eval_results.json');
  manifest.sort((a, b) => a.path.localeCompare(b.path));
  await writeFile(new URL('MANIFEST.csv', OUT), toCsv(manifest));
  console.table(runs.map(({ run, model_recorded, call_limit, trajectories, reports, resolved, official_resolved, agree, disagree }) => ({ run, model_recorded, call_limit, trajectories, reports, resolved, official_resolved, agree, disagree })));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
