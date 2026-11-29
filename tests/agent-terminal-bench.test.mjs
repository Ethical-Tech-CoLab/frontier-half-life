import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, loadModels, taskScores, RULES } from '../tools/evaluate-agent-terminal-bench.mjs';
import { settings } from '../tools/extract-terminal-bench.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

test('Terminal-Bench outputs are current and the pinned extract matches its manifest', async () => {
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) assert.equal(await readFile(resolve(root, path), 'utf8'), contents, `${path} is stale`);
  for (const line of (await readFile(resolve(root, 'data/raw/terminal-bench-2/MANIFEST.csv'), 'utf8')).trim().split('\n').slice(1)) {
    const [path, sha256, bytes] = line.split(',');
    const body = await readFile(resolve(root, 'data/raw/terminal-bench-2', path));
    assert.equal(body.length, Number(bytes), path);
    assert.equal(createHash('sha256').update(body).digest('hex'), sha256, path);
  }
  assert.deepEqual(summary.references, ['GPT-5.3-Codex']);
  assert.equal(summary.delta_points, 8);
  assert.equal(summary.confirmed.t14_label, 'insufficient references');
  for (const reading of Object.values(summary.sensitivities)) assert.equal(reading.events, 0);
});

test('every Terminus 2 model has 89 tasks with five trials; GLM-5 is a sensitivity only', async () => {
  const models = await loadModels();
  for (const m of models) {
    assert.equal(m.tasks.size, 89, m.key);
    assert.ok([...m.tasks.values()].every((t) => t.n === 5), m.key);
  }
  assert.match(models.find((m) => m.key === 'glm-5').checkpoint, /^not established/);
  assert.equal(models.find((m) => m.key === 'gpt-oss-20b-rl').open, null);
});

test('the section-4 rule fails timeouts; the sensitivities count them or drop infrastructure errors', () => {
  const trials = [
    { task: 'a', reward: '1', exception: '' }, { task: 'a', reward: '1', exception: 'AgentTimeoutError' },
    { task: 'a', reward: '', exception: 'DaytonaError' }, { task: 'a', reward: '0', exception: '' },
  ];
  assert.equal(taskScores(trials, RULES.primary).get('a').share, 1 / 4);
  assert.equal(taskScores(trials, RULES.leaderboard).get('a').share, 2 / 4);
  assert.equal(taskScores(trials, RULES.infrastructure_excluded).get('a').share, 1 / 3);
});

test('only whitelisted settings are kept; endpoints and checkpoint paths become flags', () => {
  const s = settings({ api_base: 'http://10.0.0.1:8080', api_key: 'sk-secret', tokenizer_path: '/cloud/ckpt', temperature: 0.7, reasoning_effort: 'high' });
  assert.deepEqual(JSON.parse(s.settings), { temperature: 0.7, reasoning_effort: 'high' });
  assert.equal(s.custom_endpoint, true);
  assert.equal(s.local_checkpoint_path, true);
  assert.doesNotMatch(JSON.stringify(s), /10\.0\.0\.1|sk-secret|cloud/);
});
