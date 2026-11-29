// W6 location coverage (T-017): validate the Anthropic arrangement-location register and join evidenced states to
// eGRID2023 annual-average output emission rates. A factor here is a sensitivity ("if the load were here"), never an
// allocation: no source gives a site's share of Anthropic load.
// Usage: node tools/build-location-coverage.mjs [--check]
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCSV } from './csv.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFile(resolve(root, path), 'utf8');
export const LEVELS = Object.freeze(['site', 'county', 'state', 'country', 'none']);
export const LB_TO_KG = 0.45359237;
const round = (value, digits = 1) => Number(value.toFixed(digits));
const normalize = (text) => text.replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
// Codes in eGRID's state table that are not states.
export const NON_STATES = Object.freeze(['U.S.', 'DC', 'PR']);

export function validate(rows, { captures, claims, states, filing }) {
  const problems = [];
  for (const row of rows) {
    const id = row.arrangement;
    if (!LEVELS.includes(row.location_level)) problems.push(`${id}: unknown level ${row.location_level}`);
    if (!['filed', 'company-announced'].includes(row.basis)) problems.push(`${id}: unknown basis ${row.basis}`);
    if (!claims.has(row.claim)) problems.push(`${id}: claim ${row.claim} not in the ledger`);
    const codes = row.states ? row.states.split(';') : [];
    for (const code of codes) if (!states.has(code) || code === 'U.S.') problems.push(`${id}: state ${code} not in eGRID`);
    if (['state', 'county', 'site'].includes(row.location_level) !== codes.length > 0) problems.push(`${id}: states must be given exactly for sub-national levels`);
    if (['county', 'site'].includes(row.location_level) && codes.length !== 1) problems.push(`${id}: a county or site lies in exactly one state`);
    if (row.location_level === 'none') {
      if (row.evidence || row.states) problems.push(`${id}: an unlocated row carries no evidence quote or states`);
    } else if (!row.evidence) problems.push(`${id}: evidence quote missing`);
    if (row.source.startsWith('research/')) {
      const [file, range = ''] = row.source.split('#L');
      const [first, last = first] = range.split('-L').map(Number);
      const text = range ? normalize(filing.lines.slice(first - 1, last).join(' ')) : '';
      if (file !== filing.file || !row.evidence || !text.includes(normalize(row.evidence))) problems.push(`${id}: filing locator does not hold the quote`);
    } else if (row.source) {
      const capture = captures.find((c) => c.url === row.source);
      if (!capture || (row.evidence && capture.http_status !== '200')) problems.push(`${id}: source is not a successful capture`);
    } else if (row.location_level !== 'none') problems.push(`${id}: a located row needs a source`);
  }
  return problems;
}

export const LINKS = Object.freeze(['direct', 'partial', 'prospectus', 'not-linked']);
export const KINDS = Object.freeze(['commitment', 'benefit', 'contest', 'regulation', 'scope limit']);

// F09 community evidence: every row quotes a successful capture or a located filing range; no scores.
export function validateCommunity(rows, { captures, filing }) {
  const problems = [];
  for (const row of rows) {
    const id = row.id;
    if (!LINKS.includes(row.link_to_anthropic)) problems.push(`${id}: unknown link ${row.link_to_anthropic}`);
    if (!KINDS.includes(row.kind.replace(/ \(.*\)$/, ''))) problems.push(`${id}: unknown kind ${row.kind}`);
    if (!row.evidence || !row.standing || !/^\d{4}-\d{2}-\d{2}$/.test(row.as_of)) problems.push(`${id}: evidence, standing and date are required`);
    if (row.source.startsWith('research/')) {
      const [file, range = ''] = row.source.split('#L');
      const [first, last = first] = range.split('-L').map(Number);
      const text = range && file === filing.file ? normalize(filing.lines.slice(first - 1, last).join(' ')) : '';
      if (!text.includes(normalize(row.evidence))) problems.push(`${id}: filing locator does not hold the quote`);
    } else if (captures.find((c) => c.url === row.source)?.http_status !== '200') problems.push(`${id}: source is not a successful capture`);
  }
  return problems;
}

export async function build() {
  const rows = parseCSV(await read('data/extracted/w6-location-register.csv')).rows;
  const captures = [...parseCSV(await read('data/raw/location-evidence/captures.csv')).rows, ...parseCSV(await read('data/raw/provider-disclosures/captures.csv')).rows];
  const claims = new Set(parseCSV(await read('CLAIM-LEDGER.csv')).rows.map((row) => row.claim_id));
  const stateRows = parseCSV(await read('data/raw/egrid-2023/state-rates.csv')).rows;
  const subregions = parseCSV(await read('data/raw/egrid-2023/subregion-rates.csv')).rows;
  const states = new Map(stateRows.map((row) => [row.state, Number(row.co2_lb_per_mwh)]));
  const filingFile = rows.find((row) => row.source.startsWith('research/'))?.source.split('#L')[0] ?? '';
  const filing = { file: filingFile, lines: filingFile ? (await read(filingFile)).split('\n') : [] };
  const problems = validate(rows, { captures, claims, states, filing });
  if (problems.length) throw new Error(`location register invalid:\n${problems.join('\n')}`);
  const community = parseCSV(await read('data/extracted/w6-community-evidence.csv')).rows;
  const communityProblems = validateCommunity(community, { captures, filing });
  if (communityProblems.length) throw new Error(`community evidence invalid:\n${communityProblems.join('\n')}`);

  const us = states.get('U.S.');
  const evidenced = [...new Set(rows.flatMap((row) => (row.states ? row.states.split(';') : [])))].sort();
  const stateOnly = [...states].filter(([code]) => !NON_STATES.includes(code));
  const [low] = stateOnly.reduce((a, b) => (b[1] < a[1] ? b : a));
  const [high] = stateOnly.reduce((a, b) => (b[1] > a[1] ? b : a));
  const factorRows = [...evidenced, low, high, 'U.S.'].map((code) => ({
    state: code,
    role: code === 'U.S.' ? 'national average' : evidenced.includes(code) ? `evidenced (${rows.filter((row) => row.states.split(';').includes(code)).map((row) => row.arrangement).join('; ')})` : code === low ? 'lowest state' : 'highest state',
    co2_lb_per_mwh: states.get(code),
    co2_kg_per_mwh: round(states.get(code) * LB_TO_KG),
    ratio_to_us: round(states.get(code) / us, 2),
  }));
  const ny = subregions.filter((row) => row.subregion.startsWith('NY')).map((row) => ({
    subregion: row.subregion, name: row.name,
    co2_kg_per_mwh: round(Number(row.co2_lb_per_mwh) * LB_TO_KG),
    nonbaseload_co2_kg_per_mwh: round(Number(row.nonbaseload_co2_lb_per_mwh) * LB_TO_KG),
  }));
  const count = (level) => rows.filter((row) => row.location_level === level).length;
  const summary = {
    arrangements: rows.length,
    by_level: Object.fromEntries(LEVELS.map((level) => [level, count(level)])),
    sub_national: rows.filter((row) => ['site', 'county', 'state'].includes(row.location_level)).map((row) => row.arrangement),
    load_share_known: 0,
    location_weighted_factor: 'not computable: no source attributes Anthropic load or capacity to any site, state or arrangement location',
    filing_statement_scope: 'The 424B4 US statement (L20131) closes the Anthropic Direct section, so it locates direct arrangements only',
    egrid_edition: 'eGRID2023 rev2 (EPA, 2025-06-12); annual average total output rates; state rates are generation-based',
    evidenced_states: evidenced,
    state_range: { low, low_kg_per_mwh: round(states.get(low) * LB_TO_KG), high, high_kg_per_mwh: round(states.get(high) * LB_TO_KG) },
    new_york_subregions: ny,
    community: {
      rows: community.length,
      by_link: Object.fromEntries(LINKS.map((link) => [link, community.filter((row) => row.link_to_anthropic === link).length])),
      by_kind: Object.fromEntries(KINDS.map((kind) => [kind, community.filter((row) => row.kind.replace(/ \(.*\)$/, '') === kind).length])),
      scores: 'none: the register records statements and their standing, not ratings',
    },
  };
  const csv = (list) => `${Object.keys(list[0]).join(',')}\n${list.map((row) => Object.values(row).map((v) => (/[",\n;]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v)).join(',')).join('\n')}\n`;
  return { rows, factorRows, summary, files: {
    'data/derived/w6-state-factors.csv': csv(factorRows),
    'data/derived/w6-location-coverage.json': `${JSON.stringify(summary, null, 2)}\n`,
  } };
}

async function main() {
  const { files } = await build();
  const check = process.argv.includes('--check');
  let stale = 0;
  for (const [path, contents] of Object.entries(files)) {
    if (check) {
      if ((await read(path).catch(() => '')) !== contents) { stale += 1; console.error(`stale: ${path}`); }
    } else await writeFile(resolve(root, path), contents);
  }
  if (check && stale) process.exit(1);
  console.log(check ? 'Location coverage is current.' : 'Wrote location coverage.');
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
