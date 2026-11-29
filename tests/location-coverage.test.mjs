import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as buildEgrid } from '../tools/extract-egrid-summary.mjs';
import { build, validate, validateCommunity } from '../tools/build-location-coverage.mjs';
import { parseCSV } from '../tools/csv.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFile(resolve(root, path), 'utf8');

test('the eGRID extract and the location coverage outputs are current', async () => {
  for (const builder of [buildEgrid, build]) {
    const { files } = await builder();
    for (const [path, contents] of Object.entries(files)) assert.equal(await read(path), contents, `${path} is stale`);
  }
  const { summary } = await build();
  assert.deepEqual(summary.sub_national, ['Amazon', 'Fluidstack']);
  assert.equal(summary.load_share_known, 0);
  assert.match(summary.location_weighted_factor, /^not computable/);
});

test('the location validator rejects unsupported levels, states and locators', async () => {
  const rows = parseCSV(await read('data/extracted/w6-location-register.csv')).rows;
  const filingFile = rows.find((row) => row.source.startsWith('research/')).source.split('#L')[0];
  const context = {
    captures: [...parseCSV(await read('data/raw/location-evidence/captures.csv')).rows, ...parseCSV(await read('data/raw/provider-disclosures/captures.csv')).rows],
    claims: new Set(parseCSV(await read('CLAIM-LEDGER.csv')).rows.map((row) => row.claim_id)),
    states: new Map(parseCSV(await read('data/raw/egrid-2023/state-rates.csv')).rows.map((row) => [row.state, Number(row.co2_lb_per_mwh)])),
    filing: { file: filingFile, lines: (await read(filingFile)).split('\n') },
  };
  assert.deepEqual(validate(rows, context), []);
  const edit = (name, change) => rows.map((row) => (row.arrangement === name ? { ...row, ...change } : row));
  assert.match(validate(edit('Microsoft', { location_level: 'region' }), context).join(), /unknown level/);
  const broadcom = rows.find((row) => row.arrangement === 'Broadcom equipment leases');
  assert.match(validate(edit('Broadcom equipment leases', { evidence: `${broadcom.evidence} Some capacity is in Washington.` }), context).join(), /filing locator does not hold the quote/, 'the whole quote is compared');
  assert.match(validate(edit('Amazon', { states: 'IN;OH' }), context).join(), /exactly one state/);
  assert.match(validate(edit('Fluidstack', { states: 'U.S.' }), context).join(), /not in eGRID/);
  assert.match(validate(edit('Microsoft', { evidence: 'located somewhere' }), context).join(), /unlocated row carries no evidence/);
  assert.match(validate(edit('Fluidstack', { states: 'TX;ZZ' }), context).join(), /state ZZ not in eGRID/);
  assert.match(validate(edit('Microsoft', { location_level: 'state' }), context).join(), /states must be given/);
  assert.match(validate(edit('Broadcom equipment leases', { source: `${filingFile}#L1` }), context).join(), /filing locator does not hold the quote/);
  assert.match(validate(edit('Broadcom equipment leases', { source: filingFile }), context).join(), /filing locator does not hold the quote/);
  assert.match(validate(edit('Amazon', { evidence: '' }), context).join(), /evidence quote missing/);
});

test('F06 shows every arrangement and factor row and never presents a factor as Anthropic emissions', async () => {
  const html = await read('docs/impacts.html');
  const { summary } = await build();
  const rows = parseCSV(await read('data/extracted/w6-location-register.csv')).rows;
  const factors = parseCSV(await read('data/derived/w6-state-factors.csv')).rows;
  const coverage = html.slice(html.indexOf('id="location-coverage"'), html.indexOf('id="regional-factors"'));
  assert.equal((coverage.match(/<tr data-level="/g) || []).length, rows.length);
  assert.deepEqual(summary.by_level, { site: 0, county: 1, state: 1, country: 1, none: 8 });
  for (const level of ['county', 'state', 'country', 'none']) assert.equal((coverage.match(new RegExp(`data-level="${level}"`, 'g')) || []).length, rows.filter((row) => row.location_level === level).length, level);
  const factorSection = html.slice(html.indexOf('id="regional-factors"'), html.indexOf('id="sector-boundaries"'));
  for (const row of factors) assert.ok(factorSection.includes(`<td class="num">${Number(row.co2_kg_per_mwh).toFixed(1)}</td>`), row.state);
  assert.match(factorSection, /not Anthropic’s emissions/);
  assert.doesNotMatch(html, /Anthropic(?:’s|'s)? (?:emissions|footprint) (?:is|are|was|were) \d/);
  assert.match(html, /<a href="impacts\.html" data-site-link aria-current="page">Impacts<\/a>/);
});

test('F09 lists every community statement with its standing, groups Anthropic apart from the provider cohort, and scores nothing', async () => {
  const html = await read('docs/impacts.html');
  const rows = parseCSV(await read('data/extracted/w6-community-evidence.csv')).rows;
  const section = html.slice(html.indexOf('id="community-evidence"'), html.indexOf('id="sector-boundaries"'));
  const links = ['direct', 'partial', 'prospectus', 'not-linked'];
  const html2text = (value) => value.replace(/'/g, '&#39;').replace(/"/g, '&quot;');
  for (const [index, link] of links.entries()) {
    const start = section.indexOf(`id="community-${link}"`);
    const next = links.slice(index + 1).map((other) => section.indexOf(`id="community-${other}"`)).find((at) => at > -1) ?? section.indexOf('<p class="caption">', start);
    const table = section.slice(start, next);
    const own = rows.filter((row) => row.link_to_anthropic === link);
    assert.equal((table.match(/<tr data-link="/g) || []).length, own.length, `${link} table holds its own rows`);
    for (const row of own) {
      assert.ok(table.includes(html2text(row.statement)), `${row.id} statement in the ${link} table`);
      assert.ok(table.includes(html2text(row.standing)), `${row.id} standing in the ${link} table`);
    }
  }
  assert.doesNotMatch(section, /score\s*[:=]|\d+\s*\/\s*10|rating:/i);
  assert.match(section, /coincidence of record, not evidence of a link/);
});

test('the community validator rejects unquoted, unlocated or uncaptured statements', async () => {
  const rows = parseCSV(await read('data/extracted/w6-community-evidence.csv')).rows;
  const filingFile = rows.find((row) => row.source.startsWith('research/')).source.split('#L')[0];
  const context = {
    captures: [...parseCSV(await read('data/raw/location-evidence/captures.csv')).rows, ...parseCSV(await read('data/raw/provider-disclosures/captures.csv')).rows],
    filing: { file: filingFile, lines: (await read(filingFile)).split('\n') },
  };
  assert.deepEqual(validateCommunity(rows, context), []);
  const edit = (id, change) => rows.map((row) => (row.id === id ? { ...row, ...change } : row));
  assert.match(validateCommunity(edit('E01', { link_to_anthropic: 'maybe' }), context).join(), /unknown link/);
  assert.match(validateCommunity(edit('E01', { kind: 'score (local)' }), context).join(), /unknown kind/);
  assert.match(validateCommunity(edit('E02', { standing: '' }), context).join(), /standing and date are required/);
  assert.match(validateCommunity(edit('E07', { source: `${filingFile}#L1-L2` }), context).join(), /filing locator does not hold the quote/);
  assert.match(validateCommunity(edit('E10', { source: 'https://example.com/not-captured' }), context).join(), /not a successful capture/);
});

