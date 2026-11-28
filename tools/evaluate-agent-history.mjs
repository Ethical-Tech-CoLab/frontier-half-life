// Phase 1, agent tranche: τ²-bench benchmark clock under rubric 0.4.1, from published
// leaderboard rows (unpaired; trajectories are not reachable). The primary set pools the airline,
// retail and telecom domains; banking_knowledge (alltools retrieval) is the secondary set.
// Run: node tools/evaluate-agent-history.mjs [--check]
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { margin } from '../docs/assets/js/model/clocks.mjs';
import { bestByModel, evaluatePairs, frontierReferences, followUpEnd, csv, round, summarize, CUTOFF, RUBRIC } from './evaluate-coding-history.mjs';

const RAW = new URL('../data/raw/tau2-leaderboard/', import.meta.url);
// `base` split sizes at the pinned commit (see data/raw/tau2-leaderboard/SOURCE.md).
export const TASKS = Object.freeze({ airline: 50, retail: 114, telecom: 114, banking_knowledge: 97 });
export const SIMULATOR = 'gpt-5.2';
export const PROTOCOLS = Object.freeze({
  adopted: { role: 'primary', domains: ['airline', 'retail', 'telecom'], label: 'τ²-bench airline + retail + telecom, pooled pass^1 (primary agent set)' },
  banking: { role: 'secondary', domains: ['banking_knowledge'], retrieval: 'alltools', label: 'τ²-bench banking_knowledge, alltools retrieval (secondary agent set, rubric 0.4.1)' },
});
// Weight availability from indexed excerpts of model cards and release notes (SRC-034). Open models are
// dated by when weights became downloadable, not by hosted launch. Rubric 0.4.1 (T10): a model counts
// as open only when the evaluated system is the released checkpoint; `sensitivityOpenFrom` marks a
// distinct open checkpoint that is shown only as a sensitivity.
export const WEIGHTS = Object.freeze({
  'GLM-5': { open: true, weights: '2026-02-11', licence: 'MIT', note: 'zai-org/GLM-5 on Hugging Face' },
  'Qwen3.5-397B-A17B': { open: true, weights: '2026-02-16', licence: 'Apache-2.0', note: 'Qwen/Qwen3.5-397B-A17B on Hugging Face; date as submitted' },
  'GLM-5.2': { open: true, weights: '2026-06-16', licence: 'MIT', note: 'zai-org/GLM-5.2; API and weights the same day' },
  Inkling: { open: true, weights: '2026-07-15', licence: 'Apache-2.0', note: 'thinkingmachines/Inkling on Hugging Face' },
  'Kimi K3': { open: true, weights: '2026-07-27', licence: 'Kimi K3 License (custom; commercial use with conditions)', note: 'hosted launch 2026-07-16; weights 2026-07-27' },
  'Muse Spark 1.1': { open: false, note: 'hosted only; Muse Spark Open (2026-10-15) is a later checkpoint based on Muse Spark 1.3' },
  'Qwen 3.8 Max': { open: false, sensitivityOpenFrom: '2026-08-12', licence: 'Qwen3.8-Max License (custom)', note: 'hosted API evaluated; the text-only open checkpoint Qwen3.8-2.4T-A95B (2026-08-12) is described as distinct from it' },
});
const CLOSED_VENDORS = new Set(['Anthropic', 'OpenAI', 'Google', 'xAI']);

function classify(s) {
  const entry = WEIGHTS[s.model_name];
  if (entry) return entry;
  if (CLOSED_VENDORS.has(s.model_organization)) return { open: false, note: 'hosted-only vendor model' };
  throw new Error(`No weight classification for ${s.model_name} (${s.model_organization}); add it to WEIGHTS with a source.`);
}

export async function loadSubmissions() {
  const manifest = JSON.parse(await readFile(new URL('manifest.json', RAW), 'utf8'));
  const names = [...manifest.submissions, ...manifest.legacy_submissions].sort();
  return Promise.all(names.map(async (name) => ({ name, ...JSON.parse(await readFile(new URL(`${name}/submission.json`, RAW), 'utf8')) })));
}

export function eligible(s, protocol) {
  const m = s.methodology ?? {};
  if ((s.modality ?? 'text') !== 'text' || s.submission_type !== 'standard') return false;
  if (m.user_simulator !== SIMULATOR || !/^1\.0\./.test(m.tau2_bench_version ?? '')) return false;
  return protocol.domains.every((d) => typeof s.results?.[d]?.pass_1 === 'number' && (!protocol.retrieval || s.results[d].retrieval_config === protocol.retrieval));
}

export function toModel(s, protocol, { openFromSensitivity = false } = {}) {
  const w = classify(s);
  const open = w.open || (openFromSensitivity && Boolean(w.sensitivityOpenFrom));
  const launched = s.model_release?.release_date;
  if (!launched) throw new Error(`${s.name} has no release date`);
  const n = protocol.domains.reduce((sum, d) => sum + TASKS[d], 0);
  const resolved = protocol.domains.reduce((sum, d) => sum + (s.results[d].pass_1 / 100) * TASKS[d], 0) / n;
  return { submission: s.name, model: s.model_name, display: s.model_name, org: s.model_organization,
    released: open ? (w.weights ?? w.sensitivityOpenFrom) : launched, launched, harness: s.methodology.tau2_bench_version,
    effort: s.reasoning_effort ?? 'default', evaluated: s.methodology.evaluation_date ?? s.submission_date,
    resolved, n, openWeight: open, licence: w.licence ?? '', openWeightNote: w.note,
    perDomain: protocol.domains.map((d) => `${d}=${s.results[d].pass_1}`).join(';') };
}

function evaluate(submissions, protocol, options = {}) {
  const rows = submissions.filter((s) => eligible(s, protocol)).map((s) => toModel(s, protocol, options));
  const models = bestByModel(rows);
  const end = followUpEnd(rows.flatMap((m) => [m.evaluated, m.released]));
  return { models, end, pairs: evaluatePairs(models, end), pairsAtCutoff: evaluatePairs(models, CUTOFF) };
}

const pairRow = (key, variant, p) => ({ protocol: key, role: PROTOCOLS[key].role, variant, reference: p.f.model, reference_released: p.f.released, reference_pass1: round(p.f.resolved),
  tasks: p.f.n, delta: round(p.delta, 2),
  confirmed_model: p.confirmed?.model ?? '', confirmed_released: p.confirmed?.released ?? '', confirmed_lag_days: p.confirmed?.lag ?? '',
  confirmed_diff: round(p.confirmed?.diff), confirmed_lower_bound: round(p.confirmed?.lower),
  nominal_model: p.nominal?.model ?? '', nominal_released: p.nominal?.released ?? '', nominal_lag_days: p.nominal?.lag ?? '', nominal_diff: round(p.nominal?.diff),
  status: p.confirmed ? 'confirmed match' : `not observed by ${p.end}`, censored_days: p.confirmed ? '' : p.censored,
  preexisting_matches: p.preexisting.join(';'), method: 'unpaired (published pass^1, four trials per task)' });

export async function build() {
  const submissions = await loadSubmissions();
  const runs = [
    ['adopted', 'released-checkpoints', evaluate(submissions, PROTOCOLS.adopted)],
    ['banking', 'released-checkpoints', evaluate(submissions, PROTOCOLS.banking)],
    ['banking', 'qwen-3.8-max-open', evaluate(submissions, PROTOCOLS.banking, { openFromSensitivity: true })],
  ];
  const modelRows = runs.filter(([, variant]) => variant === 'released-checkpoints').flatMap(([key, , run]) => {
    const refs = frontierReferences(run.models);
    return [...run.models].sort((a, b) => a.released.localeCompare(b.released) || a.model.localeCompare(b.model)).map((m) => ({
      protocol: key, role: PROTOCOLS[key].role, model: m.model, org: m.org, launched_submitter_reported: m.launched, clock_date: m.released, open_weight: m.openWeight,
      licence: m.licence, weight_note: m.openWeightNote, submission: m.submission, harness: m.harness, reasoning_effort: m.effort,
      evaluated: m.evaluated, pass1: round(m.resolved), tasks: m.n, per_domain_pass1: m.perDomain,
      frontier_reference: refs.some((f) => f.model === m.model) }));
  });
  const summary = { rubric: RUBRIC, cutoff: CUTOFF, simulator: SIMULATOR, source: 'data/raw/tau2-leaderboard (pinned)',
    status: 'Published leaderboard rows; unpaired; one row per model (best configuration). Primary and secondary sets are labelled separately and never pooled.' };
  for (const [key, variant, run] of runs) {
    summary[`${key}${variant === 'released-checkpoints' ? '' : `__${variant}`}`] = { role: variant === 'released-checkpoints' ? PROTOCOLS[key].role : 'sensitivity', label: PROTOCOLS[key].label, tasks: run.models[0]?.n ?? 0,
      delta_points: run.models.length ? Math.round(margin(run.models[0].n) * 100) : null, models: run.models.length,
      open_models: run.models.filter((m) => m.openWeight).length, references: frontierReferences(run.models).map((f) => f.model),
      follow_up_end: run.end, confirmed: summarize(run.pairs, 'confirmed'), nominal: summarize(run.pairs, 'nominal'),
      confirmed_at_study_cutoff: summarize(run.pairsAtCutoff, 'confirmed') };
  }
  return { modelRows, runs, summary, files: {
    'data/derived/agent-history-models.csv': csv(modelRows),
    'data/derived/agent-history-pairs.csv': csv(runs.flatMap(([key, variant, run]) => run.pairs.map((p) => pairRow(key, variant, p)))),
    'data/derived/agent-history-summary.json': `${JSON.stringify(summary, null, 2)}\n`,
  } };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check');
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) {
    const url = new URL(`../${path}`, import.meta.url);
    if (check) {
      if (await readFile(url, 'utf8') !== contents) throw new Error(`${path} is stale; run node tools/evaluate-agent-history.mjs`);
    } else await writeFile(url, contents);
  }
  console.log(JSON.stringify(summary, null, 2));
}
