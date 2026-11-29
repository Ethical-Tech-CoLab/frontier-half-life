// Terminal-Bench 2.0 per-trial extract (SRC-039). Source: the Hugging Face dataset
// harborframework/terminal-bench-2-leaderboard (Apache-2.0) at revision 572b2614…, read from its GitHub
// mirror prime-radiant-inc/terminal-bench-analysis@a15c7a4 (whose last_fetch_sha.txt names that revision).
// A sample of the mirror's files is checked byte for byte against Hugging Face (capture-web run).
// Kept: one row per trial for every Terminus 2 submission, and one row per submission for every harness,
// with whitelisted settings only: endpoints, keys and paths are never copied.
// Run: node tools/extract-terminal-bench.mjs --mirror DIR --metadata CAPTURE_DIR --sample CAPTURE_DIR
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const REVISION = '572b2614be2c0cb2527e14f5b1e4026f1072e6c1';
export const MIRROR = { repo: 'prime-radiant-inc/terminal-bench-analysis', commit: 'a15c7a4f32e2af96641179661cb0b27df7551aa9' };
const OUT = new URL('../data/raw/terminal-bench-2/', import.meta.url);
const SUBMISSIONS = 'submissions/terminal-bench/2.0';
export const SETTINGS = ['temperature', 'top_p', 'reasoning_effort', 'max_new_tokens', 'parser_name', 'use_responses_api', 'enable_summarize'];
export const INFRASTRUCTURE = new Set(['DaytonaError', 'AddTestsDirError', 'DownloadVerifierDirError', 'RewardFileNotFoundError', 'VerifierTimeoutError']);

const option = (name) => process.argv.flatMap((arg, i, all) => (all[i - 1] === `--${name}` ? [arg] : []))[0];
const sha256 = (data) => createHash('sha256').update(data).digest('hex');
const cell = (value) => { const text = String(value ?? ''); return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text; };
const toCsv = (rows) => `${Object.keys(rows[0]).join(',')}\n${rows.map((row) => Object.values(row).map(cell).join(',')).join('\n')}\n`;

// Whitelisted agent settings; the presence of a private endpoint or a local checkpoint path is recorded
// as a flag, never the value.
export function settings(kwargs = {}) {
  const kept = Object.fromEntries(SETTINGS.filter((key) => key in kwargs).map((key) => [key, kwargs[key]]));
  return { settings: JSON.stringify(kept), custom_endpoint: 'api_base' in kwargs, local_checkpoint_path: 'tokenizer_path' in kwargs };
}

export function trialRow(submission, job, file, body) {
  const d = JSON.parse(body);
  const kwargs = d.config?.agent?.kwargs ?? {};
  const reward = d.verifier_result?.rewards?.reward;
  const usage = d.agent_result ?? {};
  return { submission, job, task: d.task_name, trial: d.trial_name, reward: reward ?? '', exception: d.exception_info?.exception_type ?? '',
    agent: `${d.agent_info?.name ?? d.config?.agent?.name ?? ''} ${d.agent_info?.version ?? ''}`.trim(), model_name: d.config?.agent?.model_name ?? '',
    ...settings(kwargs), input_tokens: usage.n_input_tokens ?? '', output_tokens: usage.n_output_tokens ?? '', cost_usd: usage.cost_usd ?? '',
    started_at: d.started_at ?? '', sha256: sha256(body) };
}

function yamlModels(text) {
  const models = [];
  const clean = text.split('\n').map((line) => line.replace(/\s+#.*$/, '')).join('\n');
  for (const block of clean.split(/\n\s*-\s+/).slice(1)) {
    const field = (key) => block.match(new RegExp(`${key}:\\s*"?([^"\\n]+)"?`))?.[1]?.trim() ?? '';
    models.push({ name: field('model_name'), provider: field('model_provider'), display: field('model_display_name') });
  }
  return models;
}

async function main() {
  const mirror = option('mirror');
  const metadata = option('metadata');
  const sample = option('sample');
  if (!mirror || !metadata || !sample) throw new Error('usage: --mirror DIR --metadata CAPTURE_DIR --sample CAPTURE_DIR');
  if ((await readFile(join(mirror, 'last_fetch_sha.txt'), 'utf8')).trim() !== REVISION) throw new Error('mirror is not at the pinned revision');
  const meta = new Map();
  for (const entry of JSON.parse(await readFile(join(metadata, 'index.json'), 'utf8'))) {
    const m = entry.url.match(/\/2\.0\/([^/]+)\/metadata\.yaml$/);
    if (m && entry.status === 200) meta.set(decodeURIComponent(m[1]), await readFile(join(metadata, `${entry.name}.raw`), 'utf8'));
  }
  // Sample check: every sampled Hugging Face file must equal the mirror's bytes.
  let checked = 0;
  for (const entry of JSON.parse(await readFile(join(sample, 'index.json'), 'utf8'))) {
    if (!entry.url.includes('huggingface.co')) continue;
    if (entry.status !== 200) throw new Error(`sample fetch failed: ${entry.url}`);
    const rel = decodeURIComponent(entry.url.split(`/raw/${REVISION}/`)[1]);
    const [a, b] = await Promise.all([readFile(join(sample, `${entry.name}.raw`)), readFile(join(mirror, rel))]);
    if (!a.equals(b)) throw new Error(`mirror differs from Hugging Face: ${rel}`);
    checked += 1;
  }

  const trials = [];
  const submissions = [];
  const base = join(mirror, SUBMISSIONS);
  for (const submission of (await readdir(base)).sort()) {
    const rows = [];
    for (const job of (await readdir(join(base, submission))).sort()) {
      if (!(await stat(join(base, submission, job))).isDirectory()) continue;
      for (const trial of (await readdir(join(base, submission, job))).sort()) {
        const file = join(base, submission, job, trial, 'result.json');
        let body;
        try { body = await readFile(file, 'utf8'); } catch { continue; }
        rows.push(trialRow(submission, job, file, body));
      }
    }
    const agents = [...new Set(rows.map((r) => r.agent))];
    const models = yamlModels(meta.get(submission) ?? '');
    const tasks = new Set(rows.map((r) => r.task));
    const dates = rows.map((r) => r.started_at.slice(0, 10)).filter(Boolean).sort();
    submissions.push({ submission, harness: agents.join(';'), models: models.map((m) => m.name).join(';'), providers: models.map((m) => m.provider).join(';'),
      metadata: meta.has(submission) ? 'yes' : 'missing', trials: rows.length, tasks: tasks.size,
      mean_reward: rows.length ? Number((rows.reduce((sum, r) => sum + (Number(r.reward) || 0), 0) / rows.length).toFixed(4)) : '',
      exceptions: rows.filter((r) => r.exception).length, first_run: dates[0] ?? '', last_run: dates.at(-1) ?? '' });
    if (agents.length === 1 && agents[0].startsWith('terminus-2 ')) trials.push(...rows);
  }
  await mkdir(OUT, { recursive: true });
  const files = { 'trials.csv': toCsv(trials), 'submissions.csv': toCsv(submissions) };
  const manifest = [];
  for (const [path, contents] of Object.entries(files)) {
    await writeFile(new URL(path, OUT), contents);
    manifest.push({ path, sha256: sha256(contents), bytes: Buffer.byteLength(contents) });
  }
  await writeFile(new URL('MANIFEST.csv', OUT), toCsv(manifest));
  console.log({ submissions: submissions.length, terminus2_trials: trials.length, sample_checked: checked });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
