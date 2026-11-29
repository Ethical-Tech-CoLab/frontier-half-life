// Terminal-Bench 2.0, secondary agent set (rubric §0.2): benchmark clock on rows run with the neutral
// Terminus 2 harness, from the per-trial extract (SRC-039), under rubric 0.4.2. Five trials per task:
// a model's task score is its share of successful trials, compared paired by task over the 89 tasks.
// Success rule fixed before scoring (rubric §4): reward 1 and no exception; a timeout is a failure even if
// the verifier later passed. Sensitivities: the leaderboard's reading (reward 1 whatever the exception) and
// infrastructure errors removed from the denominator.
// Run: node tools/evaluate-agent-terminal-bench.mjs [--check]
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { margin, pairedComparison, matchStatus, daysBetween, isSaturated } from '../docs/assets/js/model/clocks.mjs';
import { CUTOFF, RUBRIC, followUpEnd, summarize, csv, round } from './evaluate-coding-history.mjs';
import { INFRASTRUCTURE } from './extract-terminal-bench.mjs';

const RAW = new URL('../data/raw/terminal-bench-2/', import.meta.url);
export const TASKS = 89;
// Release dates (closed) and weight dates (open). SRC-032 Bash Only metadata, SRC-033 τ²-bench, SRC-034
// open-weight register, SRC-039 captures of Wikipedia pages (GPT-5.3, Claude, Zhipu AI).
export const REGISTER = Object.freeze({
  'claude-opus-4-6': { display: 'Claude Opus 4.6', org: 'Anthropic', released: '2026-02-05', source: 'SRC-033; SRC-039' },
  'gpt-5.3-codex': { display: 'GPT-5.3-Codex', org: 'OpenAI', released: '2026-02-05', source: 'SRC-039' },
  'deepseek-v3.2': { display: 'DeepSeek-V3.2', org: 'DeepSeek', open: true, released: '2025-12-01', source: 'SRC-032' },
  'glm-4.7': { display: 'GLM-4.7', org: 'Z.ai', open: true, released: '2025-12-23', source: 'SRC-039', note: 'released in December 2025; 2025-12-23 is the latest dated report, used as an upper bound' },
  'kimi-k2.5': { display: 'Kimi K2.5', org: 'Moonshot AI', open: true, released: '2026-01-27', source: 'SRC-032' },
  'minimax-m2.5': { display: 'MiniMax-M2.5', org: 'MiniMax', open: true, released: '2026-02-12', source: 'SRC-032' },
  'glm-5': { display: 'GLM-5', org: 'Z.ai', open: true, released: '2026-02-11', source: 'SRC-034',
    checkpoint: 'not established: run on a private endpoint from a local checkpoint path (…/700b-sft-dsa-260127/iter_0020000_HF_FP8), with no tokens recorded' },
  'gpt-oss-20b-rl': { display: 'AfterQuery gpt-oss-20b-rl', org: 'AfterQuery', open: null, missing: 'fine-tuned checkpoint; no public weights found' },
  // Other-harness models used only for the T9 non-flagship check.
  'claude-opus-4-5': { org: 'Anthropic', released: '2025-11-24' }, 'claude-4.5-sonnet': { org: 'Anthropic', released: '2025-09-29' },
  'claude-sonnet-4-6': { org: 'Anthropic', released: '2026-02-17' }, 'claude-opus-4-7': { org: 'Anthropic', released: '2026-04-16' },
  'gpt-5.2-codex': { org: 'OpenAI', released: '2025-12-11' }, 'gpt-5.2': { org: 'OpenAI', released: '2025-12-11' },
  'gpt-5.1-codex-mini': { org: 'OpenAI', released: '2025-11-12' }, 'gpt-5-nano': { org: 'OpenAI', released: '2025-08-07' },
  'gpt-5.4': { org: 'OpenAI', released: '2026-03-05' }, 'gpt-5.5': { org: 'OpenAI', released: '2026-04-23' },
});
const canonical = (name) => name.toLowerCase().replace(/^[a-z_]+\//, '').replace(/^claude-4\.6-opus$/, 'claude-opus-4-6').replace(/^claude-opus-4\.6$/, 'claude-opus-4-6')
  .replace(/^claude-opus-4\.7$/, 'claude-opus-4-7');

function parse(text) {
  const [head, ...lines] = text.trim().split('\n');
  const keys = head.split(',');
  return lines.map((line) => {
    const values = [];
    let cur = '';
    let quoted = false;
    for (let i = 0; i < line.length; i += 1) {
      const c = line[i];
      if (quoted) {
        if (c === '"' && line[i + 1] === '"') { cur += '"'; i += 1; } else if (c === '"') quoted = false; else cur += c;
      } else if (c === '"') quoted = true;
      else if (c === ',') { values.push(cur); cur = ''; } else cur += c;
    }
    values.push(cur);
    return Object.fromEntries(keys.map((key, i) => [key, values[i]]));
  });
}

export const RULES = Object.freeze({
  primary: (t) => (t.exception ? false : t.reward === '1'),
  leaderboard: (t) => t.reward === '1',
  infrastructure_excluded: (t) => (INFRASTRUCTURE.has(t.exception) ? null : t.exception ? false : t.reward === '1'),
});

// Per-task success shares for one submission under one rule; null trials leave the denominator.
export function taskScores(trials, rule) {
  const byTask = new Map();
  for (const t of trials) {
    const ok = rule(t);
    if (ok === null) continue;
    if (!byTask.has(t.task)) byTask.set(t.task, []);
    byTask.get(t.task).push(ok ? 1 : 0);
  }
  return new Map([...byTask].map(([task, v]) => [task, { share: v.reduce((a, b) => a + b, 0) / v.length, all: v.every(Boolean), n: v.length }]));
}

// Models are keyed by the submission's declared metadata.yaml model name; the trials record API names.
export async function loadModels(rule = RULES.primary) {
  const trials = parse(await readFile(new URL('trials.csv', RAW), 'utf8'));
  const declared = new Map(parse(await readFile(new URL('submissions.csv', RAW), 'utf8')).map((s) => [s.submission, s.models]));
  const bySubmission = new Map();
  for (const t of trials) {
    if (!bySubmission.has(t.submission)) bySubmission.set(t.submission, []);
    bySubmission.get(t.submission).push(t);
  }
  return [...bySubmission].map(([submission, rows]) => {
    const key = canonical(declared.get(submission) ?? '');
    const info = REGISTER[key];
    if (!info) throw new Error(`unregistered Terminus 2 model ${key}`);
    const tasks = taskScores(rows, rule);
    const shares = [...tasks.values()];
    const cost = rows.every((t) => t.cost_usd !== '') ? rows.reduce((s, t) => s + Number(t.cost_usd), 0) : null;
    const successes = rows.filter((t) => RULES.primary(t)).length;
    const inputTokens = rows.reduce((s, t) => s + (Number(t.input_tokens) || 0), 0);
    return { submission, key, ...info, tasks, score: shares.reduce((s, v) => s + v.share, 0) / shares.length,
      passAll: shares.filter((v) => v.all).length / shares.length, trials: rows.length, successes,
      exceptions: rows.filter((t) => t.exception).length, timeouts: rows.filter((t) => t.exception === 'AgentTimeoutError').length,
      infrastructure: rows.filter((t) => INFRASTRUCTURE.has(t.exception)).length, settings: rows[0].settings,
      customEndpoint: rows[0].custom_endpoint === 'true', cost, inputTokens: inputTokens || null, outputTokens: rows.reduce((s, t) => s + (Number(t.output_tokens) || 0), 0) || null,
      lastRun: rows.map((t) => t.started_at.slice(0, 10)).sort().at(-1) };
  });
}

export function comparePaired(o, f) {
  const ids = [...f.tasks.keys()].filter((id) => o.tasks.has(id)).sort();
  return { n: ids.length, ...pairedComparison(ids.map((id) => o.tasks.get(id).share), ids.map((id) => f.tasks.get(id).share)) };
}

// T9 (rubric 0.4.2, with the δ clarification): non-flagship when another harness in the source shows a
// different model from the same vendor, released on or before the reference, ahead by more than δ. Both
// sides use the submissions table's mean reward (missing rewards as 0), so the scoring basis matches.
export function strongerElsewhere(f, delta, submissions) {
  const vendor = f.org.toLowerCase();
  const own = Number(submissions.find((s) => s.submission === f.submission).mean_reward);
  const better = submissions.filter((s) => !s.harness.startsWith('terminus-2 ') && !s.models.includes(';'))
    .map((s) => ({ ...s, key: canonical(s.models), info: REGISTER[canonical(s.models)] }))
    .filter((s) => s.info && !s.info.open && s.info.org.toLowerCase() === vendor && s.key !== f.key && s.info.released <= f.released
      && Number(s.mean_reward) > own + delta)
    .sort((a, b) => Number(b.mean_reward) - Number(a.mean_reward))[0];
  return better ? `${better.key} (${better.submission}, ${round(Number(better.mean_reward) * 100, 1)}%)` : null;
}

export function evaluate(models, submissions, end) {
  const delta = margin(TASKS);
  const closed = models.filter((m) => m.open === undefined && ['Anthropic', 'OpenAI'].includes(m.org))
    .sort((a, b) => a.released.localeCompare(b.released) || b.score - a.score);
  const refs = [];
  let best = -1;
  for (const m of closed) {
    if (m.score > best && !refs.some((r) => r.released === m.released)) refs.push(m);
    best = Math.max(best, m.score);
  }
  const open = models.filter((m) => m.open === true);
  return refs.map((f) => {
    const rows = open.map((o) => {
      if (o.checkpoint) return { o, status: `sensitivity only (checkpoint ${o.checkpoint.split(':')[0]})`, cmp: comparePaired(o, f) };
      const cmp = comparePaired(o, f);
      const s = matchStatus(cmp, delta);
      return { o, cmp, ...s, status: s.confirmed ? 'confirmed match' : s.nominal ? 'nominal match only' : 'no match' };
    });
    const eligible = rows.filter((r) => !r.o.checkpoint && r.o.released > f.released && r.o.released <= end).sort((a, b) => a.o.released.localeCompare(b.o.released));
    const describe = (hit) => (hit ? { model: hit.o.display, released: hit.o.released, lag: daysBetween(f.released, hit.o.released), diff: hit.cmp.diff, lower: hit.cmp.lower } : null);
    return { f, rows, delta, end, censored: daysBetween(f.released, end),
      confirmed: describe(eligible.find((r) => r.confirmed)), nominal: describe(eligible.find((r) => r.nominal)),
      preexisting: rows.filter((r) => !r.o.checkpoint && r.o.released <= f.released && r.confirmed).map((r) => r.o.display),
      saturated: isSaturated(f.score), nonFlagship: strongerElsewhere(f, delta, submissions) };
  });
}

export async function build() {
  const submissions = parse(await readFile(new URL('submissions.csv', RAW), 'utf8'));
  const readings = {};
  for (const [name, rule] of Object.entries(RULES)) readings[name] = await loadModels(rule);
  const models = readings.primary;
  const end = followUpEnd(models.map((m) => m.lastRun));
  const results = Object.fromEntries(Object.entries(readings).map(([name, ms]) => [name, evaluate(ms, submissions, end)]));
  const pairsAtCutoff = evaluate(models, submissions, CUTOFF);
  const refKeys = new Set(results.primary.map((p) => p.f.key));
  const modelRows = [...models].sort((a, b) => (a.released ?? '9').localeCompare(b.released ?? '9')).map((m) => ({
    submission: m.submission, model: m.display, org: m.org, clock_date: m.released ?? '', open_weight: m.open === true ? 'yes' : m.open === null ? 'unknown' : 'no',
    checkpoint_note: m.checkpoint ?? m.missing ?? '', settings: m.settings, custom_endpoint: m.customEndpoint,
    success_primary: round(m.score), success_leaderboard: round(readings.leaderboard.find((x) => x.key === m.key).score),
    success_infrastructure_excluded: round(readings.infrastructure_excluded.find((x) => x.key === m.key).score),
    pass_all_5: round(m.passAll), trials: m.trials, exceptions: m.exceptions, timeouts: m.timeouts, infrastructure_errors: m.infrastructure,
    cost_usd_recorded: m.cost === null ? '' : round(m.cost, 2), cost_per_success_usd: m.cost === null ? '' : round(m.cost / m.successes, 3),
    input_tokens_per_success: m.inputTokens ? Math.round(m.inputTokens / m.successes) : '', frontier_reference: refKeys.has(m.key), last_run: m.lastRun }));
  const gapRows = Object.entries(results).flatMap(([reading, pairs]) => pairs.flatMap((p) => p.rows.map(({ o, cmp, status }) => ({
    reading, reference: p.f.display, reference_released: p.f.released, reference_success: round(p.f.score), open_model: o.display, open_released: o.released ?? '',
    timing: o.released > p.end ? 'after follow-up end' : o.released > p.f.released ? 'after reference' : 'before reference',
    open_success: round(o.score), tasks: cmp.n, diff: round(cmp.diff), lower_bound: round(cmp.lower), status }))));
  const pairRows = results.primary.map((p) => ({ reference: p.f.display, reference_released: p.f.released, reference_success: round(p.f.score),
    reference_pass_all_5: round(p.f.passAll), delta: round(p.delta, 2), confirmed_model: p.confirmed?.model ?? '', confirmed_released: p.confirmed?.released ?? '',
    confirmed_lag_days: p.confirmed?.lag ?? '', confirmed_diff: round(p.confirmed?.diff ?? null), confirmed_lower_bound: round(p.confirmed?.lower ?? null),
    nominal_model: p.nominal?.model ?? '', nominal_lag_days: p.nominal?.lag ?? '', status: p.confirmed ? 'confirmed match' : `not observed by ${p.end}`,
    censored_days: p.confirmed ? '' : p.censored, censored_days_at_study_cutoff: p.confirmed ? '' : daysBetween(p.f.released, CUTOFF),
    preexisting_matches: p.preexisting.join(';'), non_flagship: p.nonFlagship ?? '' }));
  const summary = { rubric: RUBRIC, source: 'SRC-039', task_set: 'Terminal-Bench 2.0 (89 tasks, 5 trials each), Terminus 2 harness 2.0.0', role: 'secondary agent set',
    cutoff: CUTOFF, follow_up_end: end, delta_points: Math.round(margin(TASKS) * 100),
    status: 'Published leaderboard submissions, paired by task; settings and endpoints vary by submitter; GLM-5 enters as a sensitivity only (checkpoint not established).',
    references: results.primary.map((p) => p.f.display), confirmed: summarize(results.primary, 'confirmed'), nominal: summarize(results.primary, 'nominal'),
    confirmed_at_study_cutoff: summarize(pairsAtCutoff, 'confirmed'),
    sensitivities: Object.fromEntries(Object.entries(results).filter(([n]) => n !== 'primary').map(([n, pairs]) => [n, summarize(pairs, 'confirmed')])) };
  return { summary, files: {
    'data/derived/agent-tb2-models.csv': csv(modelRows),
    'data/derived/agent-tb2-pairs.csv': csv(pairRows),
    'data/derived/agent-tb2-gaps.csv': csv(gapRows),
    'data/derived/agent-tb2-summary.json': `${JSON.stringify(summary, null, 2)}\n`,
  } };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check');
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) {
    const url = new URL(`../${path}`, import.meta.url);
    if (check) {
      if (await readFile(url, 'utf8') !== contents) throw new Error(`${path} is stale; run node tools/evaluate-agent-terminal-bench.mjs`);
    } else await writeFile(url, contents);
  }
  console.log(JSON.stringify(summary, null, 2));
}
