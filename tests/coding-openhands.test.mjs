import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, loadModels, displayName, MAX_MISSING_COST } from '../tools/evaluate-coding-openhands.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

test('OpenHands outputs are current and the pinned extract matches its manifest', async () => {
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) assert.equal(await readFile(resolve(root, path), 'utf8'), contents, `${path} is stale`);
  for (const line of (await readFile(resolve(root, 'data/raw/openhands-index/MANIFEST.csv'), 'utf8')).trim().split('\n').slice(1)) {
    const [path, sha256, bytes] = line.split(',');
    const body = await readFile(resolve(root, 'data/raw/openhands-index', path));
    assert.equal(body.length, Number(bytes), path);
    assert.equal(createHash('sha256').update(body).digest('hex'), sha256, path);
  }
  assert.equal(summary.confirmed.references, 5);
  assert.equal(summary.confirmed.report_only_references, 1, 'Claude Fable 5 is saturated');
  assert.equal(summary.confirmed.t14_label, 'inconclusive');
  assert.match(summary.status, /T12/);
});

test('per-instance results reproduce published scores; cost per success needs near-complete costs', async () => {
  const models = await loadModels();
  assert.equal(models.length, 34);
  for (const m of models) {
    assert.equal(m.n, 500, m.model);
    assert.ok(Math.abs(m.resolved - m.published) <= 0.005, m.model);
    assert.equal(m.costPerResolved === null, m.zeroCost / m.n > MAX_MISSING_COST, m.model);
  }
  assert.equal(models.find((m) => m.model === 'GLM-5').costPerResolved, null);
});

test('Claude directory names become readable display names', () => {
  assert.deepEqual(['claude-opus-4-5', 'claude-fable-5', 'MiniMax-M2.7'].map(displayName), ['Claude Opus 4.5', 'Claude Fable 5', 'MiniMax-M2.7']);
});
