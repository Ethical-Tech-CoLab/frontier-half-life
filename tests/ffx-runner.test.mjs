import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreField, scoreInstance, validate, summarize, parseNumber } from '../tools/ffx-score.mjs';
import { runModel, dryRun, parseAnswer, readiness, loadInstances, LIMITS } from '../tools/run-ffx.mjs';

const number = { name: 'agg', type: 'number', unit: 'USD billion', description: 'aggregate' };
const month = { name: 'start', type: 'month', unit: 'YYYY-MM', description: 'start month' };
const instance = (gold) => ({ id: 'x-1', passage: 'Aggregate of $900.9 billion from September 2026.', schema: [number, month], gold });

test('fields follow rubric §3: exact amounts after scale normalization, strict months, nulls and hallucinations', () => {
  assert.equal(scoreField(number, 900.9, 900.9), 'correct');
  assert.equal(scoreField(number, 900.9, '$900.9 billion'), 'correct');
  assert.equal(scoreField(number, 900.9, '900,900 million'), 'correct');
  assert.equal(scoreField(number, 900.9, 900.93), 'wrong', 'no tolerance for amounts');
  assert.equal(scoreField(number, 20, 20.0), 'correct');
  assert.equal(scoreField(number, null, 'not found'), 'correct');
  assert.equal(scoreField(number, null, 5), 'hallucinated');
  assert.equal(scoreField(number, 900.9, null), 'abstained');
  assert.equal(scoreField(month, '2026-09', '2026-09'), 'correct');
  assert.equal(scoreField(month, '2026-09', 'September 2026'), 'wrong');
  assert.equal(parseNumber('58.2%', 'percent'), 58.2);
});

test('schema validity needs exactly the declared keys and admissible values; success needs every field', () => {
  const gold = { agg: 900.9, start: '2026-09' };
  assert.equal(validate(instance(gold), { agg: 900.9 }).valid, false);
  assert.equal(validate(instance(gold), { agg: 900.9, start: '2026-09', extra: 1 }).valid, false);
  assert.equal(validate(instance(gold), { agg: 'lots', start: '2026-09' }).valid, false);
  assert.equal(scoreInstance(instance(gold), { agg: 900.9, start: '2026-09' }).success, true);
  assert.equal(scoreInstance(instance(gold), { agg: 900.9, start: null }).success, false);
  const summary = summarize([
    { id: 'a', repeat: 1, ...scoreInstance(instance({ agg: null, start: '2026-09' }), { agg: 3, start: '2026-09' }) },
    { id: 'a', repeat: 2, ...scoreInstance(instance({ agg: null, start: '2026-09' }), { agg: null, start: '2026-09' }) },
  ]);
  assert.deepEqual([summary.document_success, summary.hallucinated_field_rate, summary.solved_every_repeat], [0.5, 0.5, 0]);
  assert.deepEqual(parseAnswer('```json\n{"agg": 1}\n```'), { agg: 1 });
});

const confirmed = { id: 'mock', provider: 'openai-compatible', base_url: 'https://host.example/v1', api_model: 'mock-1', api_key_env: 'MOCK_KEY',
  status: 'confirmed', price_usd_per_mtok: { input: 1, output: 4, source: 'https://host.example/pricing', date: '2026-11-28' } };
const reply = (content, prompt = 1000, completion = 50) => ({ ok: true, json: async () => ({ model: 'mock-1', choices: [{ message: { content } }], usage: { prompt_tokens: prompt, completion_tokens: completion } }) });

test('the runner repairs an invalid answer once, records costs, and never writes the key', async () => {
  const calls = [];
  const answers = ['{"agg": 900.9}', '{"agg": 900.9, "start": "2026-09"}'];
  const fetchImpl = async (url, init) => { calls.push({ url, init }); return reply(answers.shift()); };
  const result = await runModel({ model: confirmed, instances: [instance({ agg: 900.9, start: '2026-09' })], repeats: 1, env: { MOCK_KEY: 'secret-key' }, fetchImpl });
  assert.equal(calls.length, 2);
  assert.match(JSON.parse(calls[1].init.body).messages.at(-1).content, /missing key "start"/);
  assert.equal(result.scored[0].success, true);
  assert.equal(result.attempts.length, 2);
  assert.ok(Math.abs(result.spent - 2 * (1000 * 1 + 50 * 4) / 1e6) < 1e-9);
  assert.ok(!JSON.stringify(result).includes('secret-key'));
});

test('the runner refuses unconfirmed models and stops at the per-model ceiling', async () => {
  assert.match(readiness({ ...confirmed, status: 'to confirm', api_model: null }, {}).join(';'), /confirmed.*API model ID.*MOCK_KEY/);
  await assert.rejects(runModel({ model: confirmed, instances: [], env: {} }), /not ready/);
  // Each call costs $0.09 (90,000 input tokens at $1 per million); a $0.50 ceiling allows five passages.
  const limits = { ...LIMITS, perModelUSD: 0.5 };
  const many = Array.from({ length: 40 }, (_, i) => ({ ...instance({ agg: 900.9, start: '2026-09' }), id: `x-${i}` }));
  const result = await runModel({ model: confirmed, instances: many, repeats: 1, limits, env: { MOCK_KEY: 'k' }, fetchImpl: async () => reply('{"agg": 900.9, "start": "2026-09"}', 90000, 0) });
  assert.ok(result.spent <= limits.perModelUSD);
  assert.equal(result.scored.length, 5);
  assert.match(result.stopped, /per-model ceiling/);
  assert.ok(result.scored.length < many.length);
});

test('dry run uses the frozen set and caps each model at the rubric ceiling', async () => {
  const instances = await loadInstances();
  const [row] = dryRun([{ ...confirmed }], instances, 3);
  assert.equal(row.ceiling_usd, Math.min(LIMITS.perModelUSD, instances.length * 3 * LIMITS.perPassageUSD));
  assert.equal(typeof row.expected_usd_without_reasoning, 'number');
});
