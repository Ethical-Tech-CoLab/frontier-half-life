// SWE-Bench Pro benchmark clock from Scale's published leaderboard aggregates (SRC-037), under rubric 0.4.2.
// Author decision 2026-11-29: the 2026 gap is captured with aggregates for now. Comparisons are unpaired from
// the published 95% intervals (T1-T2), within one board, tab and harness at a time: V1 and V2 are never
// mixed, nor are SWE-agent, mini-swe-agent, Claude Code and Codex rows. This is a separate reading from the
// per-task V1 clock (CL-060), which uses another scorer.
// Run: node tools/evaluate-coding-pro-board.mjs [--check]
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { margin, matchStatus, unpairedComparison, daysBetween, isSaturated, Z_ONE_SIDED_95, Z_TWO_SIDED_95 } from '../docs/assets/js/model/clocks.mjs';
import { CUTOFF, RUBRIC, followUpEnd, summarize, reportOnly, csv, round } from './evaluate-coding-history.mjs';

const RAW = new URL('../data/raw/swebench-pro-leaderboard/', import.meta.url);
export const TASKS = Object.freeze({ 'v1/public': 730, 'v2/full': 642, 'v2/hard': 51 });
const REFERENCE_VENDORS = new Set(['Anthropic', 'OpenAI']);
// T12 (rubric 0.4.2): sets whose publisher reports likely training-time exposure are flagged like
// contamination and are never the sole basis for dating a catch-up.
export const EXPOSURE = Object.freeze({
  'v2/full': 'publisher reports likely training-time exposure on the V2 public set (SRC-037)',
  'v2/hard': 'publisher reports likely training-time exposure on the V2 public set (SRC-037)',
});

// Release dates (closed models) and weight dates (open models). Sources: SRC-032 (SWE-bench Bash Only
// metadata), SRC-033 (τ²-bench submissions), SRC-034 (open-weight register), SRC-038 (this register's
// indexed excerpts). Open models without a sourced day-level weights date are "not comparable" (T11).
export const REGISTER = Object.freeze({
  'claude-4-Sonnet': { display: 'Claude Sonnet 4', org: 'Anthropic', released: '2025-05-22', source: 'SRC-032' },
  'gpt-5-2025-08-07': { display: 'GPT-5 (high)', org: 'OpenAI', released: '2025-08-07', source: 'SRC-032' },
  'claude-4-5-Sonnet': { display: 'Claude Sonnet 4.5', org: 'Anthropic', released: '2025-09-29', source: 'SRC-032' },
  'claude-4-5-haiku': { display: 'Claude Haiku 4.5', org: 'Anthropic', released: '2025-10-15', source: 'SRC-032' },
  'claude-opus-4-5-20251101': { display: 'Claude Opus 4.5', org: 'Anthropic', released: '2025-11-24', source: 'SRC-032' },
  'gpt-5.2-codex': { display: 'GPT-5.2-Codex', org: 'OpenAI', released: '2025-12-11', source: 'SRC-032 (submitter-reported)' },
  'gpt-5.2': { display: 'GPT-5.2', org: 'OpenAI', released: '2025-12-11', source: 'SRC-032' },
  'claude-opus-4-6': { display: 'Claude Opus 4.6', org: 'Anthropic', released: '2026-02-05', source: 'SRC-033' },
  'gpt-5.4': { display: 'GPT-5.4 (xhigh)', org: 'OpenAI', released: '2026-03-05', source: 'SRC-033' },
  'Claude Sonnet 5.5': { display: 'Claude Sonnet 5.5', org: 'Anthropic', released: '2026-09-28', source: 'SRC-038' },
  'GPT 6.1 Sol': { display: 'GPT-6.1 Sol', org: 'OpenAI', released: '2026-09-29', source: 'SRC-038' },
  'Claude Haiku 5.5': { display: 'Claude Haiku 5.5', org: 'Anthropic', released: '2026-10-07', source: 'SRC-038' },
  'Claude Opus 5': { display: 'Claude Opus 5', org: 'Anthropic', released: '2026-07-24', source: 'SRC-033' },
  'GPT 5.6 Sol': { display: 'GPT-5.6 Sol', org: 'OpenAI', released: '2026-07-09', source: 'SRC-033' },
  'Claude Haiku 4.5': { display: 'Claude Haiku 4.5', org: 'Anthropic', released: '2025-10-15', source: 'SRC-032' },
  // Anthropic/OpenAI models seen only in harnesses with no open-weight row. A date is needed only for the
  // T9 non-flagship check; an undated model cannot mark a reference non-flagship.
  'Claude Fable 5.1': { display: 'Claude Fable 5.1', org: 'Anthropic', released: null },
  'Claude Sonnet 5': { display: 'Claude Sonnet 5', org: 'Anthropic', released: null },
  'GPT 6 Astra': { display: 'GPT-6 Astra', org: 'OpenAI', released: '2026-09-04', source: 'SRC-038' },
  'GPT 5.6 Terra': { display: 'GPT-5.6 Terra', org: 'OpenAI', released: null },
  // Closed models from other vendors: never references (T9), never open candidates.
  'gemini-3-pro-preview': { display: 'Gemini 3 Pro (preview)', org: 'Google' },
  'gemini-3-flash': { display: 'Gemini 3 Flash', org: 'Google' },
  'gemini-3.1-pro': { display: 'Gemini 3.1 Pro', org: 'Google' },
  'Muse Spark': { display: 'Muse Spark', org: 'Meta', note: 'hosted; distinct from Muse Spark Open' },
  'Muse Spark 1.1': { display: 'Muse Spark 1.1', org: 'Meta', note: 'hosted; distinct from Muse Spark Open' },
  'Gemini 4 Argon': { display: 'Gemini 4 Argon', org: 'Google' },
  'Gemini 3.8 Flash': { display: 'Gemini 3.8 Flash', org: 'Google' },
  'Muse Wonder 1.0': { display: 'Muse Wonder 1.0', org: 'Meta' },
  'kimi-k2-instruct': { display: 'Kimi K2 Instruct', org: 'Moonshot AI', open: true, released: '2025-07-11', source: 'SRC-032' },
  'qwen3-coder-480b-a35b': { display: 'Qwen3-Coder-480B-A35B', org: 'Alibaba', open: true, released: '2025-07-22', source: 'SRC-032' },
  'glm-4.6': { display: 'GLM-4.6', org: 'Z.ai', open: true, released: '2025-09-30', source: 'SRC-032' },
  'deepseek-v3p2': { display: 'DeepSeek-V3.2', org: 'DeepSeek', open: true, released: '2025-12-01', source: 'SRC-032' },
  'minimax-2.1': { display: 'MiniMax-M2.1', org: 'MiniMax', open: true, released: '2025-12-23', source: 'SRC-038' },
  'gemma-3-27b-it': { display: 'Gemma 3 27B', org: 'Google', open: true, released: '2025-03-12', source: 'SRC-038' },
  'llama4-maverick-17b-instruct': { display: 'Llama 4 Maverick', org: 'Meta', open: true, released: '2025-04-05', source: 'SRC-032', licence: 'Llama 4 Community License (restricted)' },
  'qwen3-235b-a22b': { display: 'Qwen3-235B-A22B', org: 'Alibaba', open: true, released: null, missing: 'variant (original or 2507) and weights date not sourced' },
  'llama3-1-405b-instruct': { display: 'Llama 3.1 405B', org: 'Meta', open: true, released: null, missing: 'day-level weights date not sourced' },
  'codestral-2405': { display: 'Codestral 22B (2405)', org: 'Mistral', open: true, released: null, missing: 'day-level weights date not sourced', licence: 'Mistral Non-Production License' },
  'gpt-oss-120b': { display: 'gpt-oss-120b', org: 'OpenAI', open: true, released: '2025-08-05', source: 'SRC-032',
    excluded: 'Published 16.20% equals the 50-call, $1-capped paper run (SRC-036), not the standard configuration' },
  Inkling: { display: 'Inkling', org: 'Thinking Machines Lab', open: true, released: '2026-07-15', source: 'SRC-034', licence: 'Apache-2.0' },
  'Kimi K3': { display: 'Kimi K3', org: 'Moonshot AI', open: true, released: '2026-07-27', source: 'SRC-034', licence: 'Kimi K3 License (custom)' },
  'GLM 5.3': { display: 'GLM-5.3', org: 'Z.ai', open: true, released: '2026-08-28', source: 'SRC-038', licence: 'GLM-5.3 License (MIT-style, with conditions)',
    note: 'announced 2026-08-14; secondary sources give weights on 2026-08-27 or 08-28, the later is used' },
  'Muse Spark Open': { display: 'Muse Spark Open', org: 'Meta', open: true, released: '2026-10-15', source: 'SRC-034; SRC-038', licence: 'Muse Model License (limited commercial terms)' },
  'MiniMax M3.1 Flash': { display: 'MiniMax M3.1 Flash', org: 'MiniMax', open: true, released: '2026-10-23', source: 'SRC-038', licence: 'MiniMax Community License' },
  'Inkling 2 Small': { display: 'Inkling 2 Small', org: 'Thinking Machines Lab', open: true, released: '2026-11-12', source: 'SRC-038', licence: 'Apache-2.0 (announced)',
    note: 'posted 2026-11-06 from the hosted model; the vendor released the same model\u2019s weights on 2026-11-12' },
});

function parse(text) {
  const [head, ...lines] = text.trim().split('\n');
  const keys = head.split(',');
  return lines.map((line) => Object.fromEntries(line.split(',').map((value, i) => [keys[i], value])));
}

export async function loadRows() {
  return parse(await readFile(new URL('rows.csv', RAW), 'utf8')).map((row) => ({ ...row, score: Number(row.score_pct) / 100, hw: Number(row.ci_half_width_pct) / 100 }));
}

// T2, unpaired from published intervals: SE of each score is its 95% half-width / 1.96.
export function compareAggregates(o, f) {
  if (!(o.hw > 0) || !(f.hw > 0)) return null;
  const se = Math.hypot(o.hw / Z_TWO_SIDED_95, f.hw / Z_TWO_SIDED_95);
  const diff = o.score - f.score;
  return { diff, se, lower: diff - Z_ONE_SIDED_95 * se, method: 'unpaired (published intervals)' };
}

export function groups(rows) {
  const out = new Map();
  for (const row of rows) {
    const key = `${row.board}/${row.tab}/${row.harness}`;
    if (!out.has(key)) out.set(key, { key, set: `${row.board}/${row.tab}`, harness: row.harness, rows: [] });
    out.get(key).rows.push(row);
  }
  return [...out.values()];
}

// T9 (rubric 0.4.2): a reference is non-flagship when the same board and tab show a different model from the
// same vendor, released on or before it, run in another harness and ahead by more than δ (the margin keeps
// harness effects and noise from triggering the rule). Returns that model, or null.
export function strongerElsewhere(f, setRows, delta = margin(TASKS[`${f.board}/${f.tab}`])) {
  const vendor = f.company;
  const better = setRows.filter((row) => row.harness !== f.harness && row.company === vendor && !REGISTER[row.model_label]?.open
    && row.model_label !== f.key && REGISTER[row.model_label]?.released && REGISTER[row.model_label].released <= f.released && row.score > f.score + delta)
    .sort((a, b) => b.score - a.score)[0];
  return better ? `${REGISTER[better.model_label].display} (${better.harness}, ${round(better.score * 100, 2)}%)` : null;
}

// T13: follow-up ends at the group's last posting date; { atStudyCutoff: true } gives the reading censored at T.
export function evaluateGroup(group, { atStudyCutoff = false, setRows = group.rows } = {}) {
  const n = TASKS[group.set];
  const delta = margin(n);
  const models = group.rows.map((row) => {
    if (!(row.model_label in REGISTER)) throw new Error(`unregistered board model ${row.model_label} (${group.key})`);
    return { ...row, ...REGISTER[row.model_label], key: row.model_label };
  });
  const open = models.filter((m) => m.open && !m.excluded);
  // Reference candidates come from the board's company field, so a row cannot drop out through the register.
  const closed = models.filter((m) => !m.open && REFERENCE_VENDORS.has({ anthropic: 'Anthropic', openai: 'OpenAI' }[m.company]));
  const references = [];
  if (open.length) {
    for (const m of closed) if (!m.released) throw new Error(`no release date for reference candidate ${m.key} (${group.key})`);
    let best = -1;
    for (const m of [...closed].sort((a, b) => a.released.localeCompare(b.released) || b.score - a.score)) {
      if (m.score > best && !references.some((r) => r.released === m.released)) references.push(m);
      best = Math.max(best, m.score);
    }
  }
  const end = atStudyCutoff ? CUTOFF : followUpEnd(group.rows.map((row) => row.posted), CUTOFF);
  const pairs = references.map((f) => {
    const rows = open.map((o) => {
      if (!o.released) return { o, status: `not comparable (missing: ${o.missing})` };
      const cmp = compareAggregates(o, f);
      if (!cmp || delta === null) return { o, cmp, status: delta === null ? 'report only (fewer than 80 tasks)' : 'not comparable (missing: published interval)' };
      const s = matchStatus(cmp, delta);
      // Sensitivity: binomial standard errors from the task count instead of the published intervals.
      const binomial = unpairedComparison(o.score, n, f.score, n);
      return { o, cmp, binomial, binomialConfirmed: binomial.lower >= -delta, ...s, status: s.confirmed ? 'confirmed match' : s.nominal ? 'nominal match only' : 'no match' };
    });
    // Only models whose weights came within follow-up can end it.
    const after = rows.filter(({ o }) => o.released && o.released > f.released && o.released <= end).sort((a, b) => a.o.released.localeCompare(b.o.released));
    const describe = (hit) => (hit ? { model: hit.o.display, released: hit.o.released, lag: daysBetween(f.released, hit.o.released), diff: hit.cmp.diff, lower: hit.cmp.lower } : null);
    return { f, rows, delta, end, censored: daysBetween(f.released, end),
      confirmed: describe(after.find((r) => r.confirmed)), nominal: describe(after.find((r) => r.nominal)),
      preexisting: rows.filter(({ o, confirmed }) => o.released && o.released <= f.released && confirmed).map(({ o }) => o.display),
      saturated: isSaturated(f.score), nonFlagship: strongerElsewhere(f, setRows), exposure: EXPOSURE[group.set] ?? '' };
  });
  return { ...group, n, delta, end, references, open, excluded: models.filter((m) => m.excluded), pairs };
}

export async function build() {
  const rows = await loadRows();
  const setRows = (g) => rows.filter((row) => `${row.board}/${row.tab}` === g.set);
  const results = groups(rows).map((g) => evaluateGroup(g, { setRows: setRows(g) }));
  const atCutoff = Object.fromEntries(groups(rows).map((g) => [g.key, evaluateGroup(g, { atStudyCutoff: true, setRows: setRows(g) })]));
  const groupRows = results.map((g) => ({ group: g.key, tasks: g.n, delta: round(g.delta, 2), rows: g.rows.length,
    anthropic_openai_rows: g.rows.filter((r) => ['anthropic', 'openai'].includes(r.company) && !REGISTER[r.model_label].open).length,
    open_weight_rows: g.open.length, references: g.references.length, follow_up_end: g.end,
    evaluable: g.delta !== null && g.references.length > 0 && g.open.length > 0 ? 'yes' : g.delta === null ? 'no: fewer than 80 tasks' : g.open.length === 0 ? 'no: no open-weight model run with this harness' : 'no: no Anthropic or OpenAI model run with this harness' }));
  const evaluable = results.filter((g) => g.delta !== null && g.references.length && g.open.length);
  const pairRows = evaluable.flatMap((g) => g.pairs.map((p) => ({ group: g.key, reference: p.f.display, reference_released: p.f.released, reference_score_pct: round(p.f.score * 100, 2),
    delta: round(p.delta, 2), confirmed_model: p.confirmed?.model ?? '', confirmed_released: p.confirmed?.released ?? '', confirmed_lag_days: p.confirmed?.lag ?? '',
    confirmed_diff: round(p.confirmed?.diff ?? null), confirmed_lower_bound: round(p.confirmed?.lower ?? null),
    nominal_model: p.nominal?.model ?? '', nominal_released: p.nominal?.released ?? '', nominal_lag_days: p.nominal?.lag ?? '',
    status: reportOnly(p) ? `report only (${[p.saturated && 'saturated', p.nonFlagship && 'non-flagship'].filter(Boolean).join('; ')}): ${p.confirmed ? 'confirmed match' : `not observed by ${p.end}`}`
      : p.confirmed ? 'confirmed match' : `not observed by ${p.end}`, censored_days: p.confirmed ? '' : p.censored,
    censored_days_at_study_cutoff: p.confirmed ? '' : daysBetween(p.f.released, CUTOFF), preexisting_matches: p.preexisting.join(';'),
    saturated: p.saturated, stronger_vendor_model_elsewhere: p.nonFlagship ?? '', exposure_flag: p.exposure })));
  const gapRows = results.filter((g) => g.references.length && g.open.length).flatMap((g) => g.pairs.flatMap((p) => p.rows.map(({ o, cmp, binomial, binomialConfirmed, status }) => ({
    group: g.key, reference: p.f.display, reference_released: p.f.released, reference_score_pct: round(p.f.score * 100, 2),
    open_model: o.display, open_released: o.released ?? '', timing: !o.released ? 'unknown' : o.released > p.end ? 'after follow-up end' : o.released > p.f.released ? 'after reference' : 'before reference',
    open_score_pct: round(o.score * 100, 2), diff_points: cmp ? round(cmp.diff * 100, 2) : '', lower_bound_points: cmp ? round(cmp.lower * 100, 2) : '', status,
    binomial_lower_bound_points: binomial ? round(binomial.lower * 100, 2) : '', binomial_status: binomial ? (binomialConfirmed ? 'confirmed match' : 'not confirmed') : '' }))));
  const summary = { rubric: RUBRIC, source: 'SRC-037', cutoff: CUTOFF,
    status: 'Published aggregates, unpaired. Separate from the per-task V1 clock (CL-060). Under rubric 0.4.2 saturated and non-flagship references are report-only, and V2 public results are exposure-flagged (never the sole basis).',
    groups: Object.fromEntries(evaluable.map((g) => [g.key, { tasks: g.n, delta_points: Math.round(g.delta * 100), follow_up_end: g.end,
      references: g.pairs.map((p) => p.f.display), confirmed: summarize(g.pairs, 'confirmed'), nominal: summarize(g.pairs, 'nominal'),
      confirmed_at_study_cutoff: summarize(atCutoff[g.key].pairs, 'confirmed'),
      saturated_references: g.pairs.filter((p) => p.saturated).length, non_flagship_references: g.pairs.filter((p) => p.nonFlagship).length,
      exposure_flag: EXPOSURE[g.set] ?? '' }])),
    not_evaluable: Object.fromEntries(groupRows.filter((g) => g.evaluable !== 'yes').map((g) => [g.group, g.evaluable])),
    excluded_rows: Object.fromEntries(Object.entries(REGISTER).filter(([, m]) => m.excluded).map(([k, m]) => [k, m.excluded])) };
  return { summary, files: {
    'data/derived/coding-pro-board-groups.csv': csv(groupRows),
    'data/derived/coding-pro-board-pairs.csv': csv(pairRows),
    'data/derived/coding-pro-board-gaps.csv': csv(gapRows),
    'data/derived/coding-pro-board-summary.json': `${JSON.stringify(summary, null, 2)}\n`,
  } };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check');
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) {
    const url = new URL(`../${path}`, import.meta.url);
    if (check) {
      if (await readFile(url, 'utf8') !== contents) throw new Error(`${path} is stale; run node tools/evaluate-coding-pro-board.mjs`);
    } else await writeFile(url, contents);
  }
  console.log(JSON.stringify(summary, null, 2));
}
