// OpenHands Index: SWE-bench Verified (500) run with the OpenHands agent, a second harness for the
// contamination-flagged coding history (rubric T12), under rubric 0.4.2. Kept as one protocol across
// OpenHands versions, as the author decided for the Bash Only view (2026-11-28). Paired by instance.
// Release dates are as recorded in the index's metadata (its maintainers require a sourced quote).
// Also: cost per resolved instance at each run's provider prices (W2, descriptive).
// Run: node tools/evaluate-coding-openhands.mjs [--check]
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { daysBetween, DAYS_PER_MONTH } from '../docs/assets/js/model/clocks.mjs';
import { CUTOFF, RUBRIC, evaluatePairs, frontierReferences, followUpEnd, summarize, csv, round } from './evaluate-coding-history.mjs';

const RAW = new URL('../data/raw/openhands-index/', import.meta.url);
// Instances with no recorded cost; above this share a model's cost per success is not reported.
export const MAX_MISSING_COST = 0.02;
const ORG = [[/^claude/i, 'Anthropic'], [/^gpt/i, 'OpenAI'], [/^gemini/i, 'Google'], [/^deepseek/i, 'DeepSeek'], [/^glm/i, 'Z.ai'], [/^kimi/i, 'Moonshot AI'],
  [/^minimax/i, 'MiniMax'], [/^nemotron/i, 'NVIDIA'], [/^qwen/i, 'Alibaba'], [/^trinity/i, 'Arcee']];

// Directory names are the index's stable keys; Claude directories are made readable (claude-opus-4-5 -> Claude Opus 4.5).
export const displayName = (dir) => (/^claude-/.test(dir)
  ? `Claude ${dir.slice(7).replace(/-(\d+)-(\d+)$/, ' $1.$2').replace(/-(\d+)$/, ' $1').replace(/^(\w)/, (c) => c.toUpperCase())}` : dir);

function parse(text) {
  const [head, ...lines] = text.trim().split('\n');
  const keys = head.split(',');
  return lines.map((line) => Object.fromEntries(line.split(',').map((value, i) => [keys[i], value])));
}

export async function loadModels() {
  const meta = parse(await readFile(new URL('models.csv', RAW), 'utf8'));
  const rows = parse(await readFile(new URL('swe-bench-instances.csv', RAW), 'utf8'));
  const byModel = new Map();
  for (const r of rows) {
    if (!byModel.has(r.directory)) byModel.set(r.directory, []);
    byModel.get(r.directory).push(r);
  }
  return meta.map((m) => {
    const inst = byModel.get(m.directory);
    const tasks = Object.fromEntries(inst.map((r) => [r.instance_id, { resolved: r.resolved === '1' }]));
    const resolvedCount = inst.filter((r) => r.resolved === '1').length;
    const zeroCost = inst.filter((r) => !Number(r.cost_usd)).length;
    const cost = inst.reduce((s, r) => s + (Number(r.cost_usd) || 0), 0);
    return { model: m.directory, display: displayName(m.directory), org: ORG.find(([re]) => re.test(m.directory))?.[1] ?? 'Other', released: m.release_date,
      openWeight: m.openness === 'open_weights', harness: m.swe_bench_agent_version, effort: 'default', resolved: resolvedCount / inst.length,
      published: Number(m.published_score) / 100, tasks, n: inst.length, submitted: m.swe_bench_submission_time.slice(0, 10),
      cost, zeroCost, costPerResolved: zeroCost / inst.length <= MAX_MISSING_COST ? cost / resolvedCount : null,
      inputPrice: m.input_price, outputPrice: m.output_price };
  });
}

export async function build() {
  const models = await loadModels();
  for (const m of models) if (Math.abs(m.resolved - m.published) > 0.005) throw new Error(`${m.model}: per-instance share differs from the published score`);
  const end = followUpEnd(models.flatMap((m) => [m.submitted, m.released]));
  const pairs = evaluatePairs(models, end);
  const pairsAtCutoff = evaluatePairs(models, CUTOFF);
  const refs = new Set(frontierReferences(models).map((f) => f.model));
  const modelRows = [...models].sort((a, b) => a.released.localeCompare(b.released) || a.model.localeCompare(b.model)).map((m) => ({
    model: m.display, org: m.org, released_index: m.released, open_weight: m.openWeight, openhands_version: m.harness, submitted: m.submitted,
    resolved: round(m.resolved), frontier_reference: refs.has(m.model), cost_usd_total: round(m.cost, 2), zero_cost_instances: m.zeroCost,
    cost_per_resolved_usd: m.costPerResolved === null ? '' : round(m.costPerResolved, 3), input_price_per_mtok: m.inputPrice, output_price_per_mtok: m.outputPrice }));
  const pairRows = pairs.map((p) => ({ reference: p.f.display, reference_released: p.f.released, reference_resolved: round(p.f.resolved), delta: round(p.delta, 2),
    confirmed_model: p.confirmed ? models.find((m) => m.model === p.confirmed.model).display : '', confirmed_released: p.confirmed?.released ?? '', confirmed_lag_days: p.confirmed?.lag ?? '',
    confirmed_diff: round(p.confirmed?.diff ?? null), confirmed_lower_bound: round(p.confirmed?.lower ?? null),
    nominal_model: p.nominal ? models.find((m) => m.model === p.nominal.model).display : '', nominal_released: p.nominal?.released ?? '', nominal_lag_days: p.nominal?.lag ?? '',
    status: p.saturated ? `report only (saturated): ${p.confirmed ? 'confirmed match' : `not observed by ${p.end}`}` : p.confirmed ? 'confirmed match' : `not observed by ${p.end}`,
    censored_days: p.confirmed ? '' : p.censored, censored_days_at_study_cutoff: p.confirmed ? '' : daysBetween(p.f.released, CUTOFF),
    preexisting_matches: p.preexisting.map((k) => models.find((m) => m.model === k).display).join(';'), flag: 'contamination-flagged history (T12)' }));
  const summary = { rubric: RUBRIC, source: 'SRC-040', task_set: 'SWE-bench Verified (500), OpenHands agent (versions vary)', cutoff: CUTOFF, follow_up_end: end,
    status: 'Contamination-flagged history (T12): never the sole basis for dating a catch-up. Separate from the Bash Only history (different harness).',
    references: pairs.map((p) => p.f.display), confirmed: summarize(pairs, 'confirmed'), nominal: summarize(pairs, 'nominal'),
    confirmed_at_study_cutoff: summarize(pairsAtCutoff, 'confirmed'),
    median_lag_months_note: `Lags in days are divided by ${DAYS_PER_MONTH} for months.` };
  return { summary, files: {
    'data/derived/coding-openhands-models.csv': csv(modelRows),
    'data/derived/coding-openhands-pairs.csv': csv(pairRows),
    'data/derived/coding-openhands-summary.json': `${JSON.stringify(summary, null, 2)}\n`,
  } };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check');
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) {
    const url = new URL(`../${path}`, import.meta.url);
    if (check) {
      if (await readFile(url, 'utf8') !== contents) throw new Error(`${path} is stale; run node tools/evaluate-coding-openhands.mjs`);
    } else await writeFile(url, contents);
  }
  console.log(JSON.stringify(summary, null, 2));
}
