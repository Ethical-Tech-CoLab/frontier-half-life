// Phase 1, primary coding set: benchmark clock on SWE-Bench Pro (public V1, 731 tasks) under rubric 0.4.2,
// from the per-task extract in data/raw/swebench-pro/ (SRC-036). Only the leaderboard's standard
// configuration counts (250-call limit, uncapped cost; rubric §0.2). Every comparison is paired by task over
// the tasks both runs attempted, with one scorer on both sides: our uniform rescoring of the bucket reports
// where both runs have them, otherwise the maintainers' per-task files.
// Run: node tools/evaluate-coding-pro.mjs [--check]
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { margin, pairedComparison, matchStatus, daysBetween, isSaturated, DAYS_PER_MONTH } from '../docs/assets/js/model/clocks.mjs';
import { CUTOFF, RUBRIC, followUpEnd, summarize, csv, round } from './evaluate-coding-history.mjs';

const RAW = new URL('../data/raw/swebench-pro/', import.meta.url);
const REFERENCE_VENDORS = new Set(['Anthropic', 'OpenAI']);
const REFERENCE_WINDOW_START = '2025-01-01';
// Standard-configuration rows on the maintainers' results page (index.html at 66f92766). Release dates and
// open-weight status as reported in the pinned SWE-bench Bash Only metadata (SRC-032).
export const RUNS = Object.freeze({
  'claude-4sonnet-10132025': { model: 'claude-sonnet-4-20250514', display: 'Claude Sonnet 4', org: 'Anthropic', released: '2025-05-22', open: false, published: 42.7,
    note: '563 of 731 tasks attempted; the published 42.70% is over 562 tasks' },
  'kimi-k2-instruct-10132025': { model: 'kimi-k2-instruct', display: 'Kimi K2 Instruct', org: 'Moonshot AI', released: '2025-07-11', open: true, published: 27.67,
    note: 'Maintainers\u2019 per-task file only: no bucket trajectories, so the configuration is unverified and the run is not rescored' },
  'glm-4p5-10222025': { model: 'glm-4.5', display: 'GLM-4.5', org: 'Z.ai', released: '2025-07-28', open: true, published: 35.52, note: 'Served through Fireworks; no maintainers\u2019 per-task file' },
  'gpt-5-250-turns-10132025': { model: 'gpt-5-2025-08-07', display: 'GPT-5 (high)', org: 'OpenAI', released: '2025-08-07', open: false, published: 36.3, note: 'Reasoning effort high' },
  'claude-45sonnet-10132025': { model: 'claude-sonnet-4-5-20250929', display: 'Claude Sonnet 4.5', org: 'Anthropic', released: '2025-09-29', open: false, published: 43.72,
    note: '109 of 730 trajectories record an 85-call limit, not 250' },
  'claude-45haiku-10222025': { model: 'claude-haiku-4-5-20251001', display: 'Claude Haiku 4.5', org: 'Anthropic', released: '2025-10-15', open: false, published: 39.45, note: 'No maintainers\u2019 per-task file' },
});
// The page's gpt-oss-120b row (16.20%) matches the gptoss-paper file, which ran at 50 calls and $1 per task:
// a different protocol, so it is excluded (rubric §0.2).
export const EXCLUDED_ROWS = Object.freeze({ 'gpt-oss-120b': 'Published 16.20% equals the 50-call, $1-capped gptoss-paper run (118/728), not the standard configuration' });

function parse(text) {
  const [head, ...lines] = text.trim().split('\n');
  const keys = head.split(',');
  return lines.map((line) => Object.fromEntries(line.split(',').map((value, i) => [keys[i], value])));
}

export async function loadRuns() {
  const rows = parse(await readFile(new URL('per-task.csv', RAW), 'utf8'));
  const tasks = new Map(parse(await readFile(new URL('tasks.csv', RAW), 'utf8')).map((t) => [t.instance_id, t]));
  const runMeta = new Map(parse((await readFile(new URL('runs.csv', RAW), 'utf8')).replace(/"[^"]*"/g, (q) => q.replace(/,/g, ';'))).map((r) => [r.run, r]));
  return Object.entries(RUNS).map(([run, info]) => {
    const mine = rows.filter((r) => r.run === run);
    const rescored = new Map(mine.filter((r) => r.trajectory === 'yes').map((r) => [r.instance_id, Number(r.resolved)]));
    const official = new Map(mine.filter((r) => r.official !== '').map((r) => [r.instance_id, Number(r.official)]));
    const meta = runMeta.get(run);
    return { run, ...info, rescored, official, tasks, runDate: meta.run_date || '2025-10-13', callLimit: meta.call_limit,
      tokensSent: Number(meta.tokens_sent) || null, loggedCost: Number(meta.logged_cost_usd) || null };
  });
}

const rate = (results) => (results.size ? [...results.values()].reduce((a, b) => a + b, 0) / results.size : null);
// Primary score of a run: rescored where available, else the maintainers' file.
export const scoreOf = (m, prefer = 'rescored') => (prefer === 'official' && m.official.size ? m.official : m.rescored.size ? m.rescored : m.official);

// Same scorer on both sides; paired over tasks both attempted (optionally restricted to a task subset).
export function compareRuns(o, f, { prefer = 'rescored', subset = null } = {}) {
  const order = prefer === 'official' ? ['official', 'rescored'] : ['rescored', 'official'];
  const scorer = order.find((key) => o[key].size && f[key].size);
  if (!scorer) return { scorer: 'none', n: 0, status: 'not comparable (missing: common scorer)' };
  const ids = [...f[scorer].keys()].filter((id) => o[scorer].has(id) && (!subset || subset(id))).sort();
  const delta = margin(ids.length);
  if (delta === null) return { scorer, n: ids.length, status: 'not comparable (fewer than 80 common tasks)' };
  const cmp = pairedComparison(ids.map((id) => o[scorer].get(id)), ids.map((id) => f[scorer].get(id)));
  return { scorer, n: ids.length, delta, ...cmp, ...matchStatus(cmp, delta) };
}

export function references(models, prefer = 'rescored') {
  const closed = models.filter((m) => !m.open && REFERENCE_VENDORS.has(m.org) && m.released >= REFERENCE_WINDOW_START)
    .map((m) => ({ ...m, score: rate(scoreOf(m, prefer)) })).sort((a, b) => a.released.localeCompare(b.released) || b.score - a.score);
  const out = [];
  let best = -1;
  for (const m of closed) {
    if (m.score > best && !out.some((r) => r.released === m.released)) out.push(m);
    best = Math.max(best, m.score);
  }
  return out;
}

export function evaluate(models, end, options = {}) {
  const open = models.filter((m) => m.open).sort((a, b) => a.released.localeCompare(b.released));
  return references(models, options.prefer).map((f) => {
    const rows = open.map((o) => ({ o, cmp: compareRuns(o, f, options) }));
    const after = rows.filter(({ o }) => o.released > f.released);
    const describe = (hit) => (hit ? { model: hit.o.model, released: hit.o.released, lag: daysBetween(f.released, hit.o.released), diff: hit.cmp.diff, lower: hit.cmp.lower } : null);
    return { f, rows, end, censored: daysBetween(f.released, end),
      confirmed: describe(after.find(({ cmp }) => cmp.confirmed)), nominal: describe(after.find(({ cmp }) => cmp.nominal)),
      preexisting: rows.filter(({ o, cmp }) => o.released <= f.released && cmp.confirmed).map(({ o }) => o.model),
      // T9 (0.4.2) needs another uncapped harness in the same source; the bucket's other runs are capped.
      saturated: isSaturated(f.score), nonFlagship: null };
  });
}

export async function build() {
  const models = await loadRuns();
  const end = followUpEnd(models.flatMap((m) => [m.runDate, m.released]));
  const v2 = (id) => models[0].tasks.get(id)?.in_v2 === 'true';
  const variants = {
    primary: { prefer: 'rescored' },
    official_files_first: { prefer: 'official' },
    v2_tasks_only: { prefer: 'rescored', subset: v2 },
  };
  const results = Object.fromEntries(Object.entries(variants).map(([name, options]) => [name, evaluate(models, end, options)]));
  const refs = new Set(results.primary.map((p) => p.f.run));
  const modelRows = [...models].sort((a, b) => a.released.localeCompare(b.released)).map((m) => {
    const primary = scoreOf(m);
    const resolved = [...primary.values()].filter(Boolean).length;
    return { run: m.run, model: m.model, display: m.display, org: m.org, released_submitter_reported: m.released, open_weight: m.open,
      scorer: m.rescored.size ? 'rescored' : 'official', attempted: primary.size, resolved, resolved_rate: round(rate(primary)),
      official_rate: m.official.size ? round(rate(m.official)) : '', published_percent: m.published, call_limit: m.callLimit || 'not recorded',
      frontier_reference: refs.has(m.run), input_tokens_per_attempt: m.tokensSent ? Math.round(m.tokensSent / m.rescored.size) : '',
      logged_cost_per_resolved_usd: m.loggedCost && m.rescored.size ? round(m.loggedCost / resolved, 2) : '', note: m.note };
  });
  const gapRows = Object.entries(results).flatMap(([variant, pairs]) => pairs.flatMap((p) => p.rows.map(({ o, cmp }) => ({
    variant, reference: p.f.model, reference_released: p.f.released, open_model: o.model, open_released: o.released,
    timing: o.released > p.f.released ? 'after reference' : 'before reference', scorer: cmp.scorer, common_tasks: cmp.n,
    delta: round(cmp.delta ?? null, 2), diff: round(cmp.diff ?? null), lower_bound: round(cmp.lower ?? null),
    status: cmp.status ?? (cmp.confirmed ? 'confirmed match' : cmp.nominal ? 'nominal match only' : 'no match') }))));
  const pairRows = results.primary.map((p) => ({ reference: p.f.model, reference_released: p.f.released, reference_resolved: round(rate(scoreOf(p.f))),
    confirmed_model: p.confirmed?.model ?? '', confirmed_released: p.confirmed?.released ?? '', confirmed_lag_days: p.confirmed?.lag ?? '',
    confirmed_diff: round(p.confirmed?.diff ?? null), confirmed_lower_bound: round(p.confirmed?.lower ?? null),
    nominal_model: p.nominal?.model ?? '', nominal_released: p.nominal?.released ?? '', nominal_lag_days: p.nominal?.lag ?? '',
    status: p.confirmed ? 'confirmed match' : `not observed by ${p.end}`, censored_days: p.confirmed ? '' : p.censored,
    censored_months: p.confirmed ? '' : round(p.censored / DAYS_PER_MONTH, 2), censored_days_at_study_cutoff: p.confirmed ? '' : daysBetween(p.f.released, CUTOFF),
    preexisting_matches: p.preexisting.join(';') }));
  const summary = {
    rubric: RUBRIC, task_set: 'SWE-Bench Pro public set V1 (731 tasks), standard configuration (250-call limit, uncapped cost), SWE-agent',
    source: 'SRC-036', cutoff: CUTOFF, follow_up_end: end,
    status: 'Primary coding benchmark clock. Per-task data end in October 2025 (no 2026 runs in the bucket), so it cannot date 2026 catch-up.',
    references: results.primary.map((p) => p.f.model),
    confirmed: summarize(results.primary, 'confirmed'), nominal: summarize(results.primary, 'nominal'),
    confirmed_at_study_cutoff: summarize(evaluate(models, CUTOFF), 'confirmed'),
    sensitivities: Object.fromEntries(Object.entries(results).filter(([name]) => name !== 'primary').map(([name, pairs]) => [name, summarize(pairs, 'confirmed')])),
    excluded_published_rows: EXCLUDED_ROWS,
  };
  return { summary, files: {
    'data/derived/coding-pro-models.csv': csv(modelRows),
    'data/derived/coding-pro-pairs.csv': csv(pairRows),
    'data/derived/coding-pro-gaps.csv': csv(gapRows),
    'data/derived/coding-pro-summary.json': `${JSON.stringify(summary, null, 2)}\n`,
  } };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check');
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) {
    const url = new URL(`../${path}`, import.meta.url);
    if (check) {
      if (await readFile(url, 'utf8') !== contents) throw new Error(`${path} is stale; run node tools/evaluate-coding-pro.mjs`);
    } else await writeFile(url, contents);
  }
  console.log(JSON.stringify(summary, null, 2));
}
