import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, hostsAt, availability, MODELS, CONTEXT_MIN } from '../tools/evaluate-commercial-availability.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

test('commercial-availability outputs are current and never claim a commercial-clock date', async () => {
  const { files, summary, rows } = await build();
  for (const [path, contents] of Object.entries(files)) assert.equal(await readFile(resolve(root, path), 'utf8'), contents, `${path} is stale`);
  assert.match(summary.status, /no commercial-clock date is claimed/);
  assert.equal(rows.find((row) => row.model === 'Muse Spark Open').status_at_cutoff, 'not evaluable: licence terms not in hand');
  for (const row of rows.filter((r) => r.first_met_us_provider_level)) {
    assert.ok(row.not_met_before < row.first_met_us_provider_level, `${row.model} has a bracket`);
    assert.ok(row.first_met_us_provider_level >= row.weights_downloadable, `${row.model} is not available before its weights`);
  }
});

test('only independent hosts with public prices and enough context count; routers and first-party APIs do not', () => {
  const glm = MODELS.find((model) => model.id === 'glm-5');
  const entry = (provider, extra = {}) => ({ model: 'glm-5', litellm_provider: provider, mode: 'chat', input_cost_per_token: 1e-6, output_cost_per_token: 3e-6, max_input_tokens: 200000, ...extra });
  const entries = {
    'zai/glm-5': entry('zai'),
    'openrouter/z-ai/glm-5': entry('openrouter'),
    'baseten/zai-org/GLM-5': entry('baseten', { max_input_tokens: undefined }),
    'together_ai/zai-org/GLM-5': entry('together_ai'),
    'bedrock/us-east-1/zai.glm-5': entry('bedrock'),
    'bedrock/eu-west-1/zai.glm-5': entry('bedrock_converse'),
    'novita/zai-org/glm-5': entry('novita', { input_cost_per_token: 0 }),
    'mystery/glm-5': entry('mystery'),
  };
  const hosts = hostsAt(glm, entries);
  assert.deepEqual(hosts.all.map((group) => group.group), ['AWS', 'Baseten', 'Together AI']);
  assert.deepEqual(hosts.withContext.map((group) => group.group), ['AWS', 'Together AI'], `context below ${CONTEXT_MIN} or missing does not count`);
  assert.equal(hosts.withContext.find((group) => group.group === 'AWS').usRegion, true);
  assert.deepEqual(hosts.unclassified, ['mystery']);
  assert.deepEqual(availability(glm, hosts), { twoHosts: true, met_strict: true, met_provider: true });
  assert.equal(availability({ ...glm, licenceClass: 'unknown' }, hosts).met_provider, null);
  const one = hostsAt(glm, { 'together_ai/zai-org/GLM-5': entry('together_ai') });
  assert.equal(availability(glm, one).met_provider, false);
});
