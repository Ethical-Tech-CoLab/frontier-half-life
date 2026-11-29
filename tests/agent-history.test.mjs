import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, loadSubmissions, eligible, toModel, PROTOCOLS } from '../tools/evaluate-agent-history.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

test('agent history outputs are current and pool the adopted domains over 278 tasks', async () => {
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) assert.equal(await readFile(resolve(root, path), 'utf8'), contents, `${path} is stale`);
  assert.equal(summary.adopted.tasks, 278);
  assert.equal(summary.adopted.delta_points, 4);
  assert.equal(summary.banking.delta_points, 8);
});

test('only standard text rows with the shared simulator, harness 1.0.x and every domain qualify', async () => {
  const submissions = await loadSubmissions();
  const adopted = submissions.filter((s) => eligible(s, PROTOCOLS.adopted));
  assert.ok(adopted.every((s) => s.methodology.user_simulator === 'gpt-5.2' && s.submission_type === 'standard'));
  assert.ok(!submissions.some((s) => s.submission_type === 'custom' && (eligible(s, PROTOCOLS.adopted) || eligible(s, PROTOCOLS.banking))));
  // Dense-only retrieval rows are not the shared banking configuration.
  const glm5 = submissions.find((s) => s.model_name === 'GLM-5');
  assert.equal(eligible(glm5, PROTOCOLS.adopted), true);
  assert.equal(eligible(glm5, PROTOCOLS.banking), false);
  const opus = toModel(submissions.find((s) => s.name === 'claude-opus-4-5_sierra_2026-02-26'), PROTOCOLS.adopted);
  assert.ok(Math.abs(opus.resolved - (0.84 * 50 + 0.7961 * 114 + 0.9232 * 114) / 278) < 1e-12);
});

test('open models are dated by weights, and Qwen 3.8 Max is open only in its sensitivity', async () => {
  const submissions = await loadSubmissions();
  const kimi = toModel(submissions.find((s) => s.model_name === 'Kimi K3'), PROTOCOLS.banking);
  assert.deepEqual([kimi.openWeight, kimi.launched, kimi.released], [true, '2026-07-16', '2026-07-27']);
  const qwen = submissions.find((s) => s.model_name === 'Qwen 3.8 Max');
  assert.equal(toModel(qwen, PROTOCOLS.banking).openWeight, false);
  assert.deepEqual([toModel(qwen, PROTOCOLS.banking, { openFromSensitivity: true }).openWeight, toModel(qwen, PROTOCOLS.banking, { openFromSensitivity: true }).released], [true, '2026-08-12']);
});

test('rubric 0.4.2 (follow-up rules from 0.4.1): follow-up ends at the source, labels need five references, and both censoring readings are kept', async () => {
  const { summary } = await build();
  assert.equal(summary.rubric, '0.4.2');
  assert.equal(summary.adopted.confirmed.t14_label, 'insufficient references');
  assert.equal(summary.banking.role, 'secondary');
  assert.equal(summary.banking.follow_up_end, '2026-08-03');
  assert.equal(summary.banking.confirmed.t14_label, 'refuted');
  assert.equal(summary.banking.confirmed_at_study_cutoff.t14_label, 'inconclusive');
  assert.equal(summary['banking__qwen-3.8-max-open'].role, 'sensitivity');
  const { summary: coding } = await import('../tools/evaluate-coding-history.mjs').then((m) => m.build());
  assert.equal(coding.follow_up_end, '2026-09-01');
  assert.equal(coding.confirmed.t14_label, 'inconclusive');
});
