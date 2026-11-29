import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, loadProfiles, validate } from '../tools/build-provider-profiles.mjs';
import { parseCSV } from '../tools/csv.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFile(resolve(root, path), 'utf8');

test('the provider profile summary is current and records the two sourced Anthropic edges', async () => {
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) assert.equal(await read(path), contents, `${path} is stale`);
  assert.deepEqual(summary.anthropic_edges.map((edge) => `${edge.provider}:${edge.status}`), ['CoreWeave:company-announced', 'Lambda:filed']);
  assert.equal(summary.by_field.utilization['not-disclosed'], 7, 'no provider discloses utilization');
});

test('the validator rejects gaps, duplicates, unsupported values and registry mismatches', async () => {
  const rows = await loadProfiles();
  const context = {
    captures: parseCSV(await read('data/raw/provider-disclosures/captures.csv')).rows,
    claims: new Set(parseCSV(await read('CLAIM-LEDGER.csv')).rows.map((row) => row.claim_id)),
    hosts: parseCSV(await read('data/derived/commercial-availability-hosts.csv')).rows,
    filingValues: new Set(parseCSV(await read('data/extracted/w1-filing-facts.csv')).rows.map((row) => row.value.replace(/,/g, ''))),
  };
  assert.deepEqual(validate(rows, context), []);
  const edit = (provider, field, change) => rows.map((row) => (row.provider === provider && row.field === field ? { ...row, ...change } : row));
  assert.match(validate(rows.filter((row) => !(row.provider === 'Baseten' && row.field === 'sites')), context).join(), /Baseten\/sites: 0 rows/);
  assert.match(validate([...rows, rows[0]], context).join(), /2 rows/);
  assert.match(validate(edit('Crusoe', 'revenue', { value: '$1B' }), context).join(), /value must be present exactly/);
  assert.match(validate(edit('Crusoe', 'financing', { evidence: '' }), context).join(), /evidence quote missing/);
  assert.match(validate(edit('Crusoe', 'financing', { source: 'https://data.sec.gov/submissions/CIK0001769628.json' }), context).join(), /not a successful capture/);
  assert.match(validate(edit('Nebius', 'open_model_hosting', { value: '7 of 7 open candidates listed' }), context).join(), /registry count is 4 of 7/);
  assert.match(validate(edit('CoreWeave', 'open_model_hosting', { value: '0 of 7 open candidates listed' }), context).join(), /registry count is 1 of 7/, 'CoreWeave hosts through its W&B Inference group');
  assert.match(validate(edit('Lambda', 'anthropic_edge', { source: 'CL-999' }), context).join(), /ledger claim/);
  assert.match(validate(edit('Lambda', 'anthropic_edge', { value: 'About $42.3B of commitments' }), context).join(), /\$42\.3B is not an extracted filing value/);
});
