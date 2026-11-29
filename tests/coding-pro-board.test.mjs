import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, loadRows, groups, evaluateGroup, compareAggregates, REGISTER } from '../tools/evaluate-coding-pro-board.mjs';
import { parseLabel, blogCounts, boards, payload } from '../tools/extract-scale-leaderboard.mjs';
import { Z_TWO_SIDED_95 } from '../docs/assets/js/model/clocks.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

test('SWE-Bench Pro aggregate outputs are current and the pinned rows match their manifest', async () => {
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) assert.equal(await readFile(resolve(root, path), 'utf8'), contents, `${path} is stale`);
  const manifest = (await readFile(resolve(root, 'data/raw/swebench-pro-leaderboard/MANIFEST.csv'), 'utf8')).trim().split('\n').slice(1);
  for (const line of manifest) {
    const [path, sha256, bytes] = line.split(',');
    const body = await readFile(resolve(root, 'data/raw/swebench-pro-leaderboard', path));
    assert.equal(body.length, Number(bytes), path);
    assert.equal(createHash('sha256').update(body).digest('hex'), sha256, path);
  }
  assert.deepEqual(Object.keys(summary.groups).sort(), ['v1/public/swe-agent', 'v2/full/mini-swe-agent']);
  for (const group of Object.values(summary.groups)) assert.equal(group.confirmed.t14_label, 'insufficient references');
  const v2 = summary.groups['v2/full/mini-swe-agent'];
  assert.deepEqual([v2.saturated_references, v2.non_flagship_references, v2.confirmed.references, v2.confirmed.report_only_references], [2, 1, 0, 2]);
  assert.match(v2.exposure_flag, /exposure/);
  assert.equal(summary.groups['v1/public/swe-agent'].confirmed.references, 3);
});

test('labels give the harness: V1 "*" is mini-swe-agent, V2 names it; the blog counts parse despite dotted names', () => {
  assert.deepEqual(parseLabel('v1', 'gpt-5.4 (xHigh)*'), { harness: 'mini-swe-agent', model_label: 'gpt-5.4', effort: 'xHigh' });
  assert.deepEqual(parseLabel('v1', 'claude-4-Sonnet'), { harness: 'swe-agent', model_label: 'claude-4-Sonnet', effort: '' });
  assert.deepEqual(parseLabel('v2', 'GPT 6.1 Sol (mini-swe-agent) xhigh'), { harness: 'mini-swe-agent', model_label: 'GPT 6.1 Sol', effort: 'xhigh' });
  assert.equal(parseLabel('v2', 'Claude Opus 5 (Claude Code) xhigh').harness, 'claude-code');
  assert.throws(() => parseLabel('v2', 'Mystery (Cursor) high'), /unknown harness/);
  const counts = blogCounts('x Resolved counts — public, then private: A 5.3 10/20 and 3/4; B 1/2 and 0/1. Next sentence 7/8 and 1/2.');
  assert.deepEqual(counts.map((c) => [c.model_label, c.public_resolved, c.private_tasks]), [['A 5.3', 10, 4], ['B', 1, 1]]);
  const html = `<script>self.__next_f.push([1,${JSON.stringify('x"leaderboardTitle":"T","variants":[{"key":"full","entries":[{"model":"a ] b"}]}] y')}])</script>`;
  assert.equal(boards(payload(html))[0].variants[0].entries[0].model, 'a ] b');
});

test('comparisons never cross a board, tab or harness, and use the published intervals', async () => {
  const rows = await loadRows();
  for (const group of groups(rows)) assert.equal(new Set(group.rows.map((r) => `${r.board}/${r.tab}/${r.harness}`)).size, 1);
  const hw = 0.01 * Z_TWO_SIDED_95;
  const cmp = compareAggregates({ score: 0.95, hw }, { score: 0.96, hw });
  assert.ok(Math.abs(cmp.se - Math.SQRT2 / 100) < 1e-12);
  assert.equal(compareAggregates({ score: 0.9, hw: 0 }, { score: 0.9, hw: 0.01 }), null);
  const hard = evaluateGroup(groups(rows).find((g) => g.key === 'v2/hard/mini-swe-agent'));
  assert.equal(hard.delta, null);
  assert.ok(hard.pairs.every((p) => !p.confirmed && p.rows.every((r) => r.status === 'report only (fewer than 80 tasks)')));
});

test('open models are dated by weights; undated ones are not comparable; capped rows are excluded', async () => {
  const v1 = evaluateGroup(groups(await loadRows()).find((g) => g.key === 'v1/public/swe-agent'));
  assert.deepEqual(v1.references.map((r) => r.key), ['claude-4-Sonnet', 'claude-4-5-Sonnet', 'claude-opus-4-5-20251101']);
  assert.ok(v1.excluded.some((m) => m.key === 'gpt-oss-120b'));
  const statuses = v1.pairs[0].rows.filter((r) => !r.o.released).map((r) => r.status);
  assert.equal(statuses.length, 3);
  assert.ok(statuses.every((s) => s.startsWith('not comparable (missing:')));
  assert.equal(REGISTER['Inkling 2 Small'].released, '2026-11-12');
  const v2 = evaluateGroup(groups(await loadRows()).find((g) => g.key === 'v2/full/mini-swe-agent'));
  assert.deepEqual(v2.pairs.map((p) => [p.f.key, p.confirmed.model, p.confirmed.lag]), [['Claude Sonnet 5.5', 'Muse Spark Open', 17], ['GPT 6.1 Sol', 'Muse Spark Open', 16]]);
  assert.deepEqual(v2.pairs[0].preexisting.sort(), ['GLM-5.3', 'Kimi K3']);
  // Follow-up: weights after the group's last posting cannot end it; the study-cutoff reading runs to T.
  assert.ok(v2.pairs.every((p) => p.rows.some((r) => r.o.key === 'Inkling 2 Small' && r.confirmed) && p.end === '2026-11-06'));
  const v1AtCutoff = evaluateGroup(groups(await loadRows()).find((g) => g.key === 'v1/public/swe-agent'), { atStudyCutoff: true });
  assert.deepEqual(v1AtCutoff.pairs.map((p) => p.censored), [557, 427, 371]);
  assert.throws(() => evaluateGroup({ key: 'x', set: 'v2/full', rows: [{ model_label: 'Unknown Model', company: 'openai', posted: '2026-10-01' }] }), /unregistered/);
});
