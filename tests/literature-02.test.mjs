import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCSV } from '../tools/csv.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFile(resolve(root, path), 'utf8');

test('every brief check has a known status, and verified items rest on a successful capture with a quote', async () => {
  const checks = parseCSV(await read('data/extracted/lit02-brief-checks.csv')).rows;
  const captures = parseCSV(await read('data/raw/literature-02/captures.csv')).rows;
  assert.equal(checks.length, 23);
  for (const row of checks) {
    assert.ok(['verified', 'discrepancy', 'not-captured'].includes(row.status), row.brief_item);
    const capture = captures.find((c) => c.url === row.source);
    assert.ok(capture?.used_for.split(', ').includes(row.brief_item), `${row.brief_item} is logged against its capture`);
    if (row.status === 'not-captured') {
      assert.equal(row.evidence, '', row.brief_item);
      assert.notEqual(capture.http_status, '200', `${row.brief_item} was blocked`);
      assert.ok(row.note, `${row.brief_item} says why it was not captured`);
    } else {
      assert.equal(capture?.http_status, '200', `${row.brief_item} source captured`);
      assert.ok(row.evidence, `${row.brief_item} keeps a quote`);
      if (row.status === 'discrepancy') assert.ok(row.note, `${row.brief_item} explains the discrepancy`);
    }
  }
  const note = await read('research/LITERATURE-TRANCHE-02.md');
  const count = (status) => checks.filter((row) => row.status === status).length;
  assert.match(note, new RegExp(`\\*\\*${count('verified')} are verified\\*\\*, \\*\\*${count('discrepancy')} differ from the primary page\\*\\*, and \\*\\*${count('not-captured')} could not be captured\\*\\*`));
});
