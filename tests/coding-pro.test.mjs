import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, compareRuns, references } from '../tools/evaluate-coding-pro.mjs';
import { pyList, resolvedFrom } from '../tools/score-swebench-pro.mjs';
import { summarizeTrajectory } from '../tools/fetch-swebench-pro.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

test('SWE-Bench Pro outputs are current and the pinned extract matches its manifest', async () => {
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) assert.equal(await readFile(resolve(root, path), 'utf8'), contents, `${path} is stale`);
  assert.deepEqual(summary.references, ['claude-sonnet-4-20250514', 'claude-sonnet-4-5-20250929']);
  assert.equal(summary.follow_up_end, '2025-10-22');
  assert.equal(summary.confirmed.t14_label, 'insufficient references');
  const manifest = (await readFile(resolve(root, 'data/raw/swebench-pro/MANIFEST.csv'), 'utf8')).trim().split('\n').slice(1);
  for (const line of manifest) {
    const [path, sha256, bytes] = line.split(',');
    const body = await readFile(resolve(root, 'data/raw/swebench-pro', path));
    assert.equal(body.length, Number(bytes), path);
    assert.equal(createHash('sha256').update(body).digest('hex'), sha256, path);
  }
});

test('the official v1 rule: every FAIL_TO_PASS and PASS_TO_PASS test must pass, as Python list literals', () => {
  assert.deepEqual(pyList(`['a | it\\'s "x"', "b::c", 'd\\x41']`), [`a | it's "x"`, 'b::c', 'dA']);
  const report = { tests: [{ name: 'a', status: 'PASSED' }, { name: 'b', status: 'FAILED' }, { name: 'c', status: 'PASSED' }] };
  assert.equal(resolvedFrom(report, ['a', 'c']), true);
  assert.equal(resolvedFrom(report, ['a', 'b']), false);
  assert.equal(resolvedFrom(report, ['a', 'missing']), false);
  assert.equal(resolvedFrom(null, ['a']), false);
});

test('trajectory summaries come from the tail and ignore keys inside encoded strings', () => {
  const replay = JSON.stringify({ agent: { type: 'default', model: { name: 'm', per_instance_call_limit: 250, api_key: 'secret' } } });
  const text = JSON.stringify({ history: [{ content: '"model_stats": {"instance_cost": 99}' }],
    info: { exit_status: 'submitted', model_stats: { instance_cost: 1.5, api_calls: 3 } }, replay_config: replay });
  const full = summarizeTrajectory(text);
  assert.deepEqual(full.model_stats, { instance_cost: 1.5, api_calls: 3 });
  assert.deepEqual(full.model, { name: 'm', per_instance_call_limit: 250 });
  assert.equal(summarizeTrajectory(text.slice(-40)).model_stats, undefined);
});

test('comparisons use one scorer on both sides, paired over common tasks; references must set a record', () => {
  const run = (rescored, official, extra = {}) => ({ rescored: new Map(rescored), official: new Map(official), ...extra });
  const ids = Array.from({ length: 100 }, (_, i) => `t${i}`);
  const f = run(ids.map((id, i) => [id, Number(i < 50)]), ids.map((id, i) => [id, Number(i < 40)]));
  const o = run(ids.slice(0, 90).map((id, i) => [id, Number(i < 45)]), []);
  const both = compareRuns(o, f);
  assert.equal(both.scorer, 'rescored');
  assert.equal(both.n, 90);
  assert.equal(compareRuns(run([], ids.map((id) => [id, 1])), f).scorer, 'official');
  assert.equal(compareRuns(run([], ids.map((id) => [id, 1])), run(ids.map((id) => [id, 1]), [])).status, 'not comparable (missing: common scorer)');
  const models = [
    run([['a', 1], ['b', 0]], [], { org: 'Anthropic', open: false, released: '2025-05-22', model: 'first' }),
    run([['a', 0], ['b', 0]], [], { org: 'OpenAI', open: false, released: '2025-08-07', model: 'lower' }),
    run([['a', 1], ['b', 1]], [], { org: 'Anthropic', open: false, released: '2025-09-29', model: 'record' }),
  ];
  assert.deepEqual(references(models).map((m) => m.model), ['first', 'record']);
});
