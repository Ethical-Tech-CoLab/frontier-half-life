// W5 provider profiles (T-016): validate the curated register in data/extracted/w5-provider-profiles.csv and
// summarise it. Each provider has exactly one row per field; a missing value is a row with an explicit status.
// Usage: node tools/build-provider-profiles.mjs [--check]
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCSV } from './csv.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const CUTOFF = '2026-11-30';

export const PROVIDERS = Object.freeze([
  { name: 'CoreWeave', archetype: 'Infrastructure (neocloud)', listing: 'Nasdaq: CRWV' },
  { name: 'Nebius', archetype: 'Infrastructure (neocloud)', listing: 'Nasdaq: NBIS' },
  { name: 'Lambda', archetype: 'Infrastructure (neocloud)', listing: 'No listing found; private debt financings' },
  { name: 'Crusoe', archetype: 'Infrastructure (neocloud)', listing: 'Private (Series F, 2026)' },
  { name: 'Together AI', archetype: 'Managed inference', listing: 'No listing found' },
  { name: 'Fireworks AI', archetype: 'Managed inference', listing: 'No listing found' },
  { name: 'Baseten', archetype: 'Managed inference', listing: 'No listing found' },
]);

export const FIELDS = Object.freeze([
  ['anthropic_edge', 'Relationship to Anthropic'],
  ['capacity_active', 'Active capacity'],
  ['capacity_contracted', 'Contracted capacity'],
  ['sites', 'Sites'],
  ['revenue', 'Revenue'],
  ['capex', 'Capital expenditure'],
  ['contract_value', 'Contract value'],
  ['financing', 'Latest financing'],
  ['open_model_hosting', 'Hosts the open candidates'],
  ['utilization', 'Utilization'],
]);

// Host groups in data/derived/commercial-availability-hosts.csv that belong to each provider.
export const HOST_GROUPS = Object.freeze({
  CoreWeave: ['CoreWeave (W&B Inference)'], Nebius: ['Nebius'], Lambda: [], Crusoe: [],
  'Together AI': ['Together AI'], 'Fireworks AI': ['Fireworks AI'], Baseten: ['Baseten'],
});

// Statuses with a value, and statuses that record why there is none.
export const VALUED = Object.freeze(['filed', 'company-announced', 'registry', 'lead-unverified']);
export const MISSING = Object.freeze(['awaiting-filing', 'not-disclosed']);

const read = (path) => readFile(resolve(root, path), 'utf8');

export async function loadProfiles() {
  return parseCSV(await read('data/extracted/w5-provider-profiles.csv')).rows;
}

export function validate(rows, { captures, claims, hosts, filingValues }) {
  const problems = [];
  const names = PROVIDERS.map((p) => p.name);
  const fields = FIELDS.map(([id]) => id);
  for (const name of names) {
    for (const field of fields) {
      const count = rows.filter((row) => row.provider === name && row.field === field).length;
      if (count !== 1) problems.push(`${name}/${field}: ${count} rows`);
    }
  }
  for (const row of rows) {
    const id = `${row.provider}/${row.field}`;
    if (!names.includes(row.provider) || !fields.includes(row.field)) problems.push(`${id}: unknown provider or field`);
    if (![...VALUED, ...MISSING].includes(row.status)) problems.push(`${id}: unknown status ${row.status}`);
    if (VALUED.includes(row.status) !== (row.value !== '')) problems.push(`${id}: value must be present exactly when the status carries one`);
    if (row.as_of && (!/^\d{4}-\d{2}-\d{2}$/.test(row.as_of) || row.as_of > CUTOFF)) problems.push(`${id}: bad as_of ${row.as_of}`);
    if (VALUED.includes(row.status) && !row.as_of) problems.push(`${id}: valued row needs as_of`);
    if (['company-announced', 'lead-unverified'].includes(row.status)) {
      const capture = captures.find((c) => c.url === row.source);
      if (!capture || capture.http_status !== '200') problems.push(`${id}: source is not a successful capture`);
      if (!row.evidence) problems.push(`${id}: evidence quote missing`);
    }
    if (row.status === 'filed') {
      if (!claims.has(row.source)) problems.push(`${id}: filed source must be a ledger claim`);
      for (const [, amount] of row.value.matchAll(/\$(\d+(?:\.\d+)?)B/g)) if (!filingValues.has(amount)) problems.push(`${id}: $${amount}B is not an extracted filing value`);
    }
    if (row.status === 'registry') {
      const groups = HOST_GROUPS[row.provider] ?? [];
      const listed = new Set(hosts.filter((h) => groups.includes(h.host)).map((h) => h.model)).size;
      const total = new Set(hosts.map((h) => h.model)).size;
      if (row.value !== `${listed} of ${total} open candidates listed`) problems.push(`${id}: registry count is ${listed} of ${total}`);
    }
  }
  return problems;
}

export async function build() {
  const rows = await loadProfiles();
  const captures = parseCSV(await read('data/raw/provider-disclosures/captures.csv')).rows;
  const claims = new Set(parseCSV(await read('CLAIM-LEDGER.csv')).rows.map((row) => row.claim_id));
  const hosts = parseCSV(await read('data/derived/commercial-availability-hosts.csv')).rows;
  const filingValues = new Set(parseCSV(await read('data/extracted/w1-filing-facts.csv')).rows.map((row) => row.value.replace(/,/g, '')));
  const problems = validate(rows, { captures, claims, hosts, filingValues });
  if (problems.length) throw new Error(`provider register invalid:\n${problems.join('\n')}`);
  const count = (list, status) => list.filter((row) => row.status === status).length;
  const statuses = [...VALUED, ...MISSING];
  const summary = {
    cutoff: CUTOFF,
    providers: PROVIDERS.length,
    fields: FIELDS.length,
    by_provider: Object.fromEntries(PROVIDERS.map(({ name }) => {
      const own = rows.filter((row) => row.provider === name);
      return [name, Object.fromEntries(statuses.map((status) => [status, count(own, status)]))];
    })),
    by_field: Object.fromEntries(FIELDS.map(([field]) => {
      const own = rows.filter((row) => row.field === field);
      return [field, Object.fromEntries(statuses.map((status) => [status, count(own, status)]))];
    })),
    anthropic_edges: rows.filter((row) => row.field === 'anthropic_edge' && ['filed', 'company-announced'].includes(row.status))
      .map((row) => ({ provider: row.provider, status: row.status, as_of: row.as_of })),
    captures: captures.length,
    failed_captures: captures.filter((c) => c.http_status !== '200').map((c) => c.page),
  };
  return { rows, summary, files: { 'data/derived/w5-provider-profiles-summary.json': `${JSON.stringify(summary, null, 2)}\n` } };
}

async function main() {
  const { files } = await build();
  const check = process.argv.includes('--check');
  let stale = 0;
  for (const [path, contents] of Object.entries(files)) {
    if (check) {
      const current = await read(path).catch(() => '');
      if (current !== contents) { stale += 1; console.error(`stale: ${path}`); }
    } else await writeFile(resolve(root, path), contents);
  }
  if (check && stale) process.exit(1);
  console.log(check ? 'Provider profiles are current.' : 'Wrote provider profile summary.');
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
