// Phase 2 runner for the ffx-0.4 extraction workload (rubric 0.4.1: T3, T5, T6).
// Calls a model only when its registry entry is confirmed (API model ID and dated public prices)
// and its API key is present in the named environment variable. Keys are never written anywhere.
//
//   node tools/run-ffx.mjs --dry-run                     # cost ceilings for every registered model, no network
//   node tools/run-ffx.mjs --model <id> [--repeats 3] [--limit N] [--force]
//
// Outputs: data/runs/ffx-0.4/<model>/attempts.jsonl, scores.json and manifest.json.
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { instanceSchema, validate, scoreInstance, summarize } from './ffx-score.mjs';
import { FROZEN_SHA256, VERSION } from './build-ffx.mjs';

export const PROMPT_VERSION = 'ffx-prompt-0.4.1';
export const RUBRIC = '0.4.1';
export const LIMITS = Object.freeze({ perPassageUSD: 0.10, attempts: 2, perModelUSD: 60, repeats: 3, maxOutputTokens: 4096 });
const root = new URL('../', import.meta.url);
const REGISTRY = new URL('research/phase2/models.json', root);
const INSTANCES = new URL('research/ffx-0.4/instances.jsonl', root);

export async function loadInstances() {
  const text = await readFile(INSTANCES, 'utf8');
  if (createHash('sha256').update(text).digest('hex') !== FROZEN_SHA256) throw new Error(`${VERSION} does not match its frozen checksum`);
  return text.trim().split('\n').map((line) => JSON.parse(line));
}

export function buildMessages(instance) {
  const fields = instance.schema.map((field) => `- "${field.name}": ${field.description}. ${field.type === 'month' ? 'A string "YYYY-MM".' : `A JSON number in ${field.unit}.`}`).join('\n');
  return {
    system: 'You extract values from passages of SEC filings. Answer with one JSON object and nothing else.',
    user: `Passage:\n"""\n${instance.passage}\n"""\n\nReturn a JSON object with exactly these keys:\n${fields}\n\nRules:\n- Give a value only if the passage states it. If the passage does not state it, use null.\n- Numbers: a JSON number in the stated unit, without currency symbols, commas or scale words.\n- Do not compute or infer values that the passage does not state.`,
  };
}

export function parseAnswer(text) {
  const body = String(text ?? '').replace(/```(?:json)?/gi, '');
  const start = body.indexOf('{');
  const end = body.lastIndexOf('}');
  if (start === -1 || end < start) return null;
  try { return JSON.parse(body.slice(start, end + 1)); } catch { return null; }
}

// Provider adapters return { text, inputTokens, outputTokens }; `fetchImpl` is injectable for tests.
export const PROVIDERS = {
  async anthropic({ model, key, messages, maxTokens, fetchImpl }) {
    const response = await fetchImpl(`${model.base_url ?? 'https://api.anthropic.com'}/v1/messages`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: model.api_model, max_tokens: maxTokens, system: messages.system, messages: messages.turns }),
    });
    if (!response.ok) throw new Error(`${model.id}: HTTP ${response.status}`);
    const data = await response.json();
    return { text: (data.content ?? []).filter((part) => part.type === 'text').map((part) => part.text).join(''),
      inputTokens: data.usage?.input_tokens ?? 0, outputTokens: data.usage?.output_tokens ?? 0, servedModel: data.model ?? null };
  },
  async 'openai-compatible'({ model, key, messages, maxTokens, fetchImpl }) {
    const response = await fetchImpl(`${model.base_url}/chat/completions`, {
      method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: model.api_model, max_completion_tokens: maxTokens, messages: [{ role: 'system', content: messages.system }, ...messages.turns] }),
    });
    if (!response.ok) throw new Error(`${model.id}: HTTP ${response.status}`);
    const data = await response.json();
    return { text: data.choices?.[0]?.message?.content ?? '', inputTokens: data.usage?.prompt_tokens ?? 0,
      outputTokens: data.usage?.completion_tokens ?? 0, servedModel: data.model ?? null };
  },
};

const cost = (model, inputTokens, outputTokens) => (inputTokens * model.price_usd_per_mtok.input + outputTokens * model.price_usd_per_mtok.output) / 1e6;
const estimateTokens = (text) => Math.ceil(text.length / 3);

export function readiness(model, env = process.env) {
  const missing = [];
  if (model.status !== 'confirmed') missing.push('status is not "confirmed"');
  if (!model.api_model) missing.push('API model ID');
  if (!model.price_usd_per_mtok?.input || !model.price_usd_per_mtok?.output || !model.price_usd_per_mtok?.source || !model.price_usd_per_mtok?.date) missing.push('dated public prices with a source');
  if (model.provider === 'openai-compatible' && !model.base_url) missing.push('base URL');
  if (!PROVIDERS[model.provider]) missing.push(`known provider (got "${model.provider}")`);
  if (!model.api_key_env || !env[model.api_key_env]) missing.push(`API key in $${model.api_key_env ?? '?'}`);
  return missing;
}

// Ceiling without prices: every (instance, repeat) may spend at most the per-passage cap.
export function dryRun(models, instances, repeats = LIMITS.repeats) {
  const inputTokens = instances.reduce((sum, instance) => sum + estimateTokens(buildMessages(instance).system + buildMessages(instance).user), 0);
  const capCeiling = Math.min(LIMITS.perModelUSD, instances.length * repeats * LIMITS.perPassageUSD);
  return models.map((model) => {
    const priced = model.price_usd_per_mtok?.input && model.price_usd_per_mtok?.output;
    const expected = priced ? repeats * cost(model, inputTokens, instances.reduce((sum, instance) => sum + 40 + 30 * instance.schema.length, 0)) : null;
    return { model: model.id, role: model.role, status: model.status, ceiling_usd: Number(capCeiling.toFixed(2)),
      expected_usd_without_reasoning: expected === null ? 'needs prices' : Number(expected.toFixed(2)), input_tokens_per_repeat: inputTokens, readiness: readiness(model, {}).filter((item) => !item.startsWith('API key')) };
  });
}

// One model over the frozen set. Each (instance, repeat) gets up to two attempts (initial plus one
// validator repair) within $0.10; the run stops when the per-model ceiling would be exceeded.
// Output tokens are capped from the remaining budget; input cost is estimated at 3 characters per
// token, so a single call can overshoot a cap only if the provider counts more input tokens.
export async function runModel({ model, instances, repeats = LIMITS.repeats, limits = LIMITS, env = process.env, fetchImpl = fetch, now = () => new Date().toISOString() }) {
  const missing = readiness(model, env);
  if (missing.length) throw new Error(`${model.id} is not ready: ${missing.join('; ')}`);
  const key = env[model.api_key_env];
  const call = PROVIDERS[model.provider];
  const attempts = [];
  const scored = [];
  let spent = 0;
  let stopped = null;
  for (let repeat = 1; repeat <= repeats && !stopped; repeat += 1) {
    for (const instance of instances) {
      // Start a passage only if a full passage budget remains, so the model ceiling holds.
      if (limits.perModelUSD - spent < limits.perPassageUSD) { stopped = `per-model ceiling of $${limits.perModelUSD} reached`; break; }
      const base = buildMessages(instance);
      let turns = [{ role: 'user', content: base.user }];
      let passageSpend = 0;
      let output = null;
      for (let attempt = 1; attempt <= limits.attempts; attempt += 1) {
        const inputEstimate = estimateTokens(base.system + turns.map((turn) => turn.content).join(''));
        const room = Math.min(limits.perPassageUSD - passageSpend, limits.perModelUSD - spent) - (inputEstimate * model.price_usd_per_mtok.input) / 1e6;
        const maxTokens = Math.min(limits.maxOutputTokens, Math.floor((room * 1e6) / model.price_usd_per_mtok.output));
        if (maxTokens < 64) break;
        const started = now();
        const reply = await call({ model, key, messages: { system: base.system, turns }, maxTokens, fetchImpl });
        const charge = cost(model, reply.inputTokens, reply.outputTokens);
        passageSpend += charge;
        spent += charge;
        output = parseAnswer(reply.text);
        const check = validate(instance, output);
        attempts.push({ instance: instance.id, repeat, attempt, started, model: model.id, api_model: model.api_model, served_model: reply.servedModel,
          endpoint: model.provider === 'anthropic' ? (model.base_url ?? 'https://api.anthropic.com') : model.base_url, max_tokens: maxTokens,
          input_tokens: reply.inputTokens, output_tokens: reply.outputTokens, cost_usd: Number(charge.toFixed(6)), text: reply.text, valid: check.valid, errors: check.errors });
        if (check.valid) break;
        turns = [...turns, { role: 'assistant', content: reply.text }, { role: 'user', content: `Your answer was not valid: ${check.errors.join('; ')}. Return only the corrected JSON object.` }];
      }
      scored.push({ ...scoreInstance(instance, output), repeat });
    }
  }
  return { attempts, scored, spent: Number(spent.toFixed(6)), stopped, summary: summarize(scored) };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
  const registry = JSON.parse(await readFile(REGISTRY, 'utf8'));
  const instances = (await loadInstances()).slice(0, option('--limit') ? Number(option('--limit')) : undefined);
  const repeats = Number(option('--repeats') ?? LIMITS.repeats);
  if (args.includes('--dry-run')) {
    console.table(dryRun(registry.models, instances, repeats).map((row) => ({ ...row, readiness: row.readiness.join('; ') || 'ready (key checked at run time)' })));
  } else {
    const model = registry.models.find((entry) => entry.id === option('--model'));
    if (!model) throw new Error('Pass --model <id> from research/phase2/models.json, or --dry-run.');
    const dir = new URL(`data/runs/${VERSION}/${model.id}/`, root);
    const exists = await access(new URL('manifest.json', dir)).then(() => true, () => false);
    if (exists && !args.includes('--force')) throw new Error(`${model.id} already has a run; pass --force to replace it.`);
    const started = new Date().toISOString();
    const result = await runModel({ model, instances, repeats });
    await mkdir(dir, { recursive: true });
    await writeFile(new URL('attempts.jsonl', dir), `${result.attempts.map((row) => JSON.stringify(row)).join('\n')}\n`);
    await writeFile(new URL('scores.json', dir), `${JSON.stringify({ summary: result.summary, scored: result.scored }, null, 2)}\n`);
    const { api_key_env, ...publicModel } = model;
    await writeFile(new URL('manifest.json', dir), `${JSON.stringify({ rubric: RUBRIC, set: VERSION, set_sha256: FROZEN_SHA256, prompt_version: PROMPT_VERSION,
      limits: LIMITS, repeats, instances: instances.length, model: publicModel, started, finished: new Date().toISOString(),
      spent_usd: result.spent, stopped: result.stopped }, null, 2)}\n`);
    console.log(JSON.stringify({ model: model.id, spent_usd: result.spent, stopped: result.stopped, ...result.summary }, null, 2));
  }
}
