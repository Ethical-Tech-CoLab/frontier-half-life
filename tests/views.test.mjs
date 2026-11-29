import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCSV } from '../tools/csv.mjs';
import { evaluatePressure, parseThreshold, initializeStress, summary } from '../docs/assets/js/stress.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFile(resolve(root, path), 'utf8');
const text = (html) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'");

test('every dollar amount on the providers page traces to an extracted filing fact or the provider register', async () => {
  const html = await read('docs/providers.html');
  const split = html.indexOf('id="provider-candidates"');
  const filing = text(html.slice(html.indexOf('<main'), split));
  const profiles = text(html.slice(split, html.indexOf('</main>')));
  const values = new Set(parseCSV(await read('data/extracted/w1-filing-facts.csv')).rows.map((row) => row.value.replace(/,/g, '')));
  const register = parseCSV(await read('data/extracted/w5-provider-profiles.csv')).rows.map((row) => row.value.replace(/,/g, '')).join(' ');
  const amounts = (part) => [...part.matchAll(/\$(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))?B/g)].flatMap((match) => match.slice(1).filter(Boolean));
  assert.ok(amounts(filing).length >= 10, 'page states amounts');
  for (const amount of amounts(filing)) {
    const derived = amount === '5.5';
    assert.ok(values.has(amount) || values.has(`${amount}.0`) || derived, `$${amount}B is not an extracted value`);
  }
  const registered = new Set(amounts(register));
  for (const amount of amounts(profiles)) assert.ok(values.has(amount) || registered.has(amount), `$${amount}B is not in the filings or the provider register`);
});

test('named arrangements are never totalled and research candidates keep unknown fields visible', async () => {
  const html = await read('docs/providers.html');
  const named = html.slice(html.indexOf('id="named-arrangements"'), html.indexOf('id="provider-candidates"'));
  assert.doesNotMatch(named, /total-row|>Total|Sum of/i);
  assert.match(named, /must not be summed/);
  const candidates = html.slice(html.indexOf('id="provider-candidates"'));
  const rows = [...candidates.matchAll(/<tr><th scope="row">([^<]+)<\/th>/g)].map((match) => match[1]);
  assert.deepEqual(rows, ['CoreWeave', 'Nebius', 'Lambda', 'Crusoe', 'Together AI', 'Fireworks AI', 'Baseten']);
  const register = parseCSV(await read('data/extracted/w5-provider-profiles.csv')).rows;
  const edge = (row) => row.field === 'anthropic_edge';
  for (const [label, expected] of [['None found', register.filter((row) => edge(row) && row.status === 'not-disclosed').length],
    ['Not disclosed', register.filter((row) => !edge(row) && row.status === 'not-disclosed').length],
    ['Awaiting filing text', register.filter((row) => row.status === 'awaiting-filing').length]]) {
    assert.equal((candidates.match(new RegExp(`<span class="cell-state">${label}</span>`, 'g')) || []).length, expected, label);
  }
  assert.equal((candidates.match(/absence is not evidence of no relationship/g) || []).length, 4, 'unfound relationships keep the FR-08 caveat');
  assert.equal((candidates.match(/<td>/g) || []).length, 7 * 7, 'seven providers by seven columns');
  assert.match(candidates, /Filed · 2026-11-10 · <a href="evidence\.html#cl-023" data-site-link>CL-023<\/a>/);
  assert.match(candidates, /Company-announced · 2026-04-10/);
  assert.match(html, /CHK-11 pass/);
  assert.match(html, /href="paper\.html#p06" data-site-link/);
});

test('the compute-pressure boundary needs strictly-above values over consecutive known quarters', () => {
  const quarters = [251.06, 176.62, 148.12, 144.36, 71.59, 48.1, 58.17].map((ratio, index) => ({ period: `Q${index}`, ratio }));
  const base = evaluatePressure(quarters);
  assert.equal(base.met, true);
  assert.equal(base.firstMet, 'Q3');
  assert.equal(base.longest, 5);
  assert.equal(evaluatePressure(quarters, 150).longest, 2);
  assert.equal(evaluatePressure(quarters, 150).met, false);
  assert.equal(evaluatePressure([{ period: 'a', ratio: 60 }], 60).rows[0].above, false, 'strictly above');
  const gap = evaluatePressure([70, 70, null, 70, 70].map((ratio, index) => ({ period: `q${index}`, ratio })), 60);
  assert.equal(gap.longest, 2, 'a missing quarter interrupts continuity');
  assert.match(summary(evaluatePressure(quarters, 300)), /not “safe”/);
  for (const bad of ['', 'abc', '0', '301', 'Infinity']) assert.ok(parseThreshold(bad).error, bad);
  assert.equal(parseThreshold(' 75 ').value, 75);
});

test('the stress view withholds results on invalid input and recomputes on valid input', async () => {
  const html = await read('docs/uncertainty.html');
  assert.match(html, /<form id="pressure-form"[^>]*hidden/);
  assert.equal((html.match(/Insufficient evidence/g) || []).length, 2);
  assert.match(html, /No trials yet/);
  assert.match(html, /Boundary met: above 60% for 4 consecutive quarters by Q4-2025/);
  const cells = () => ({ above: { textContent: '' }, run: { textContent: '' }, met: { textContent: '' } });
  const rows = [251.06, 176.62, 148.12, 144.36, 71.59, 48.1, 58.17].map((ratio, index) => {
    const c = cells();
    return { dataset: { period: `Q${index}`, ratio: String(ratio) }, querySelector: (selector) => c[selector.match(/"(\w+)"/)[1]], c };
  });
  const listeners = {};
  const input = { value: '60', setAttribute() {}, removeAttribute() {}, addEventListener: (event, callback) => { listeners[event] = callback; } };
  const form = { hidden: true, elements: { threshold: input }, addEventListener() {} };
  const nodes = { '#pressure-form': form, '#threshold-error': { hidden: true, textContent: '' }, '#pressure-status': { textContent: '' },
    '#pressure-table': { dataset: { scaleMax: '260' }, style: { setProperty(key, value) { this[key] = value; } } }, '#threshold-label': { textContent: '' } };
  const document = { querySelector: (selector) => nodes[selector], querySelectorAll: () => rows };
  const controller = initializeStress({ document });
  assert.equal(form.hidden, false);
  input.value = '150';
  assert.equal(controller.apply().longest, 2);
  assert.equal(nodes['#pressure-table'].style['--threshold-pos'], '57.69%');
  assert.equal(rows[2].c.above.textContent, 'Not above');
  assert.match(nodes['#pressure-status'].textContent, /Not met/);
  input.value = 'abc';
  assert.equal(controller.apply(), null);
  assert.equal(nodes['#threshold-error'].hidden, false);
  assert.equal(rows[0].dataset.stale, 'true');
  assert.match(nodes['#pressure-status'].textContent, /withheld/);
});

test('the efficiency view keeps six measures in their own units and only the financial row has values', async () => {
  const html = await read('docs/efficiency.html');
  const rows = [...html.matchAll(/<tr id="measure-([\w-]+)">/g)].map((match) => match[1]);
  assert.deepEqual(rows, ['financial', 'issuer-definition', 'operation-compute', 'task-cost', 'capacity', 'energy']);
  const facts = parseCSV(await read('data/extracted/w1-filing-facts.csv')).rows;
  const ratios = ['Q1-2025', 'Q2-2025', 'Q3-2025', 'Q4-2025', 'Q1-2026', 'Q2-2026', 'Q3-2026']
    .map((period) => facts.find((row) => row.fact_id === 'CI-PCT-Q' && row.filing === '424B4' && row.period === period).value);
  assert.ok(html.includes(ratios.map((value) => `${value}%</span>`).join(' → ').replace(/<\/span>/g, '</span>')) || ratios.every((value) => html.includes(`${value}%`)));
  assert.equal((html.match(/<span class="status-label">Unknown<\/span>/g) || []).length, 3);
  const unknownRows = html.split('<tr id="measure-').slice(4).join('');
  assert.doesNotMatch(text(unknownRows), /\d+(\.\d+)?\s?(kWh|Wh|USD|%)/, 'unknown rows state no invented values');
  assert.match(html, /href="paper\.html#p03" data-site-link>Return to P03/);
});

test('print is revealed only by script and calls the browser print dialog', async () => {
  const { initializePrint } = await import('../docs/assets/js/site.mjs');
  let printed = 0;
  let onClick;
  const button = { hidden: true, addEventListener: (event, callback) => { onClick = callback; } };
  assert.equal(initializePrint({ document: { querySelectorAll: () => [button] }, print: () => { printed += 1; } }), 1);
  assert.equal(button.hidden, false);
  onClick();
  assert.equal(printed, 1);
  const paper = await read('docs/paper.html');
  assert.match(paper, /<button type="button" class="button secondary" data-print hidden>/);
  assert.match(paper, /class="print-only">Printed from the live research reader/);
});

test('every brand prints with the contrast-tested light tokens', async () => {
  const { THEMES, tokensFor } = await import('../docs/assets/js/themes.mjs');
  const css = await read('docs/assets/themes.css');
  const block = css.slice(css.indexOf('@media print'));
  assert.match(block, /:root, :root\[data-brand\] \{/);
  for (const [key, value] of Object.entries(tokensFor(THEMES['colab-daylight']))) assert.ok(block.includes(`${key}: ${value};`), key);
});

test('published review snapshots match their recorded SHA-256 checksums', async () => {
  const { createHash } = await import('node:crypto');
  const { SITE } = await import('../docs/assets/js/config.mjs');
  assert.ok(SITE.snapshots.length >= 1);
  for (const snapshot of SITE.snapshots) {
    const sums = (await read(`docs/${snapshot.checksums}`)).trim().split('\n').map((line) => line.split(/\s+/));
    assert.equal(sums.length, 2);
    for (const [hash, name] of sums) {
      const data = await readFile(resolve(root, 'docs', snapshot.checksums, '..', name));
      assert.equal(createHash('sha256').update(data).digest('hex'), hash, name);
      assert.equal(data.subarray(0, 5).toString(), '%PDF-', `${name} is a PDF`);
    }
  }
});

test('F03 renders every release pair from the derived data and keeps censored references and unevaluated clocks visible', async () => {
  const html = await read('docs/equivalency.html');
  const agent = parseCSV(await read('data/derived/agent-history-pairs.csv')).rows.filter((row) => row.variant === 'released-checkpoints');
  const coding = [...parseCSV(await read('data/derived/coding-history-pairs.csv')).rows, ...parseCSV(await read('data/derived/coding-pro-pairs.csv')).rows,
    ...parseCSV(await read('data/derived/coding-pro-board-pairs.csv')).rows.filter((row) => row.group === 'v2/full/mini-swe-agent'),
    ...parseCSV(await read('data/derived/agent-tb2-pairs.csv')).rows, ...parseCSV(await read('data/derived/coding-openhands-pairs.csv')).rows];
  assert.match(html, /id="release-pairs"/);
  assert.match(html, /id="pro-pairs"/);
  assert.match(html, /href="evidence\.html#cl-060"/);
  assert.match(html, /id="pro-v2-pairs"/);
  assert.match(html, /id="tb2-pairs"/);
  assert.match(html, /id="openhands-pairs"/);
  assert.match(html, /href="evidence\.html#cl-063"/);
  assert.match(html, /href="evidence\.html#cl-062"/);
  assert.match(html, /<a href="equivalency.html" data-site-link aria-current="page">Equivalency<\/a>/);
  assert.equal((html.match(/<tr data-status="/g) ?? []).length, agent.length + coding.length);
  const unmatched = [...agent, ...coding].filter((row) => row.confirmed_lag_days === '');
  assert.equal((html.match(/data-status="censored"/g) ?? []).length, unmatched.filter((row) => !row.status.startsWith('report only')).length);
  assert.equal((html.match(/Not observed by \d{4}-\d{2}-\d{2}/g) ?? []).length, unmatched.length);
  for (const row of [...agent, ...coding].filter((r) => r.confirmed_lag_days !== '')) assert.ok(html.includes(`<td class="num">${row.confirmed_lag_days}</td>`), row.reference);
  assert.equal((html.match(/<span class="status-label">Not evaluated(?: · [^<]+)?<\/span>/g) ?? []).length, 2, 'workload and commercial clocks');
  assert.match(html, /Not evaluated · availability met for \d+ of \d+/);
  for (const label of ['insufficient references', 'refuted', 'inconclusive']) assert.match(html, new RegExp(`T14 label \\(rubric 0\\.4\\.2\\): “${label}”`));
  assert.equal((html.match(/data-status="report-only"/g) ?? []).length, 3, 'V2 references and Claude Fable 5 are report-only under 0.4.2');
  assert.match(html, /href="\.\.\/data\/derived\/agent-history-pairs\.csv"/);
  assert.match(html, /href="evidence\.html#cl-056"/);
});
