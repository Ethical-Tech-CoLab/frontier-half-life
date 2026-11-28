// Commercial-clock availability (rubric 0.4.1, T8) for the Phase 2 open candidates, from weekly
// extracts of LiteLLM's price registry (data/raw/litellm-prices). This dates when each model first met
// the availability conditions; it is not the commercial clock, which also needs a workload match.
// Run: node tools/evaluate-commercial-availability.mjs [--check]
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { daysBetween } from '../docs/assets/js/model/clocks.mjs';
import { csv, round, CUTOFF, RUBRIC } from './evaluate-coding-history.mjs';

export const CONTEXT_MIN = 128000;
// Licence classes from SRC-034 (indexed model cards). "conditions": commercial use allowed with
// revenue-threshold terms for model-as-a-service businesses; "unknown": terms not in hand.
export const MODELS = Object.freeze([
  { id: 'glm-5', label: 'GLM-5', developer: 'Z.ai', weights: '2026-02-11', licence: 'MIT', licenceClass: 'permissive', firstParty: ['zai'], pattern: '(?:^|[/._-])glm-5(?:-fp8)?$' },
  { id: 'qwen3.5-397b-a17b', label: 'Qwen3.5-397B-A17B', developer: 'Alibaba', weights: '2026-02-16', licence: 'Apache-2.0', licenceClass: 'permissive', firstParty: ['dashscope', 'qwencloud', 'qwen_ai_platform'], pattern: 'qwen3[.-]5-397b-a17b(?:-fp8)?$' },
  { id: 'glm-5.2', label: 'GLM-5.2', developer: 'Z.ai', weights: '2026-06-16', licence: 'MIT', licenceClass: 'permissive', firstParty: ['zai'], pattern: '(?:^|[/._-])glm-5[.p]2(?:-(?:fp8|fast|us|spot))*$' },
  { id: 'inkling', label: 'Inkling', developer: 'Thinking Machines Lab', weights: '2026-07-15', licence: 'Apache-2.0', licenceClass: 'permissive', firstParty: [], pattern: '(?:^|/)inkling$' },
  { id: 'kimi-k3', label: 'Kimi K3', developer: 'Moonshot AI', weights: '2026-07-27', licence: 'Kimi K3 License', licenceClass: 'conditions', firstParty: ['moonshot'], pattern: 'kimi-k3(?:-(?:fast|us|spot))*$' },
  { id: 'qwen3.8-2.4t-a95b', label: 'Qwen3.8-2.4T-A95B', developer: 'Alibaba', weights: '2026-08-12', licence: 'Qwen3.8-Max License', licenceClass: 'conditions', firstParty: ['dashscope', 'qwencloud', 'qwen_ai_platform'], pattern: 'qwen3[.-]8-2[.-]4t-a95b$' },
  { id: 'muse-spark-open', label: 'Muse Spark Open', developer: 'Meta', weights: '2026-10-15', licence: 'Muse Model License', licenceClass: 'unknown', firstParty: [], pattern: 'muse-spark-open(?:-816b-a42b)?$' },
]);
// Coordinator classification (to confirm). kind: host = runs models and lists public per-token prices;
// router = resells or routes other hosts' capacity, or is not a public per-token API (excluded).
// group joins listings run by one company. us: 'us' = US-headquartered host (provider-level basis);
// otherwise US availability counts only when a listing names a US region.
export const PROVIDERS = Object.freeze({
  together_ai: { group: 'Together AI', kind: 'host', us: 'us' },
  fireworks_ai: { group: 'Fireworks AI', kind: 'host', us: 'us' },
  azure_ai: { group: 'Fireworks AI', kind: 'host', us: 'us', note: 'FW- models on Azure AI Foundry are Fireworks-operated' },
  deepinfra: { group: 'DeepInfra', kind: 'host', us: 'us' },
  baseten: { group: 'Baseten', kind: 'host', us: 'us' },
  cloudflare: { group: 'Cloudflare', kind: 'host', us: 'us' },
  wandb: { group: 'CoreWeave (W&B Inference)', kind: 'host', us: 'us' },
  databricks: { group: 'Databricks', kind: 'host', us: 'us' },
  groq: { group: 'Groq', kind: 'host', us: 'us' },
  cerebras: { group: 'Cerebras', kind: 'host', us: 'us' },
  sambanova: { group: 'SambaNova', kind: 'host', us: 'us' },
  'vertex_ai-zai_models': { group: 'Google Cloud', kind: 'host', us: 'us' },
  bedrock: { group: 'AWS', kind: 'host', us: 'region' },
  bedrock_converse: { group: 'AWS', kind: 'host', us: 'region' },
  bedrock_mantle: { group: 'AWS', kind: 'host', us: 'region' },
  nebius: { group: 'Nebius', kind: 'host', us: 'region' },
  novita: { group: 'Novita AI', kind: 'host', us: 'region' },
  gmi: { group: 'GMI Cloud', kind: 'host', us: 'region' },
  friendliai: { group: 'FriendliAI', kind: 'host', us: 'region' },
  scaleway: { group: 'Scaleway', kind: 'host', us: 'region' },
  mistral: { group: 'Mistral AI', kind: 'host', us: 'region' },
  streamlake: { group: 'StreamLake (Kuaishou)', kind: 'host', us: 'region' },
  tencent: { group: 'Tencent Cloud', kind: 'host', us: 'region' },
  huawei_maas: { group: 'Huawei Cloud', kind: 'host', us: 'region' },
  dashscope: { group: 'Alibaba Cloud', kind: 'host', us: 'region' },
  qwencloud: { group: 'Alibaba Cloud', kind: 'host', us: 'region' },
  qwen_ai_platform: { group: 'Alibaba Cloud', kind: 'host', us: 'region' },
  zai: { group: 'Z.ai', kind: 'host', us: 'region' },
  moonshot: { group: 'Moonshot AI', kind: 'host', us: 'region' },
  ...Object.fromEntries(['openrouter', 'aihubmix', 'aiand', 'kyma', 'opencode_go', 'perplexity', 'perplexity_orchestrator', 'github_copilot',
    'clf_ai_gateway', 'empiriolabs', 'wally', 'vercel_ai_gateway', 'requesty'].map((id) => [id, { group: id, kind: 'router', us: 'n/a' }])),
});
const US_REGION = /(?:^|\/)(?:us[.-]|bedrock(?:_converse|_mantle)?\/us-)|-us$/i;

export async function loadSnapshots() {
  const text = await readFile(new URL('../data/raw/litellm-prices/snapshots.jsonl', import.meta.url), 'utf8');
  return text.trim().split('\n').map((line) => JSON.parse(line));
}

const qualifies = (entry) => ['chat', 'responses'].includes(entry.mode) && entry.input_cost_per_token > 0 && entry.output_cost_per_token > 0;
const context = (entry) => entry.max_input_tokens ?? entry.max_tokens ?? null;

// One model at one snapshot: independent host groups with a public per-token price, by condition.
export function hostsAt(model, entries) {
  const groups = new Map();
  const unclassified = new Set();
  for (const [key, entry] of Object.entries(entries)) {
    if (entry.model !== model.id || !qualifies(entry)) continue;
    const provider = PROVIDERS[entry.litellm_provider];
    if (!provider) { unclassified.add(entry.litellm_provider); continue; }
    if (provider.kind !== 'host' || model.firstParty.includes(entry.litellm_provider)) continue;
    const group = groups.get(provider.group) ?? { group: provider.group, providers: new Set(), keys: [], context: null, input: Infinity, output: Infinity, usProvider: provider.us === 'us', usRegion: false };
    group.providers.add(entry.litellm_provider);
    group.keys.push(key);
    group.context = Math.max(group.context ?? 0, context(entry) ?? 0) || group.context;
    group.input = Math.min(group.input, entry.input_cost_per_token * 1e6);
    group.output = Math.min(group.output, entry.output_cost_per_token * 1e6);
    group.usRegion ||= US_REGION.test(key);
    groups.set(provider.group, group);
  }
  const all = [...groups.values()].sort((a, b) => a.group.localeCompare(b.group));
  const withContext = all.filter((group) => group.context !== null && group.context >= CONTEXT_MIN);
  return { all, withContext, unclassified: [...unclassified].sort() };
}

// T8 availability, two readings of "available in the United States": a listing names a US region
// (strict), or a qualifying host is US-headquartered (provider-level).
export function availability(model, hosts) {
  const licence = model.licenceClass === 'unknown' ? null : true;
  const twoHosts = hosts.withContext.length >= 2;
  const strict = hosts.withContext.some((group) => group.usRegion);
  const provider = hosts.withContext.some((group) => group.usRegion || group.usProvider);
  const met = (us) => (licence === null ? null : twoHosts && us);
  return { twoHosts, met_strict: met(strict), met_provider: met(provider) };
}

export async function build() {
  const snapshots = await loadSnapshots();
  const rows = [];
  const hostRows = [];
  const unclassified = new Set();
  for (const model of MODELS) {
    let firstTwo = null; let firstStrict = null; let firstProvider = null; let previous = null; const firstSeen = new Map();
    let bracket = { two: null, strict: null, provider: null };
    for (const snapshot of snapshots) {
      const hosts = hostsAt(model, snapshot.entries);
      hosts.unclassified.forEach((id) => unclassified.add(id));
      for (const group of hosts.all) if (!firstSeen.has(group.group)) firstSeen.set(group.group, snapshot.date);
      const result = availability(model, hosts);
      if (result.twoHosts && !firstTwo) { firstTwo = snapshot.date; bracket.two = previous; }
      if (result.met_strict && !firstStrict) { firstStrict = snapshot.date; bracket.strict = previous; }
      if (result.met_provider && !firstProvider) { firstProvider = snapshot.date; bracket.provider = previous; }
      previous = snapshot.date;
    }
    const last = snapshots.at(-1);
    const hosts = hostsAt(model, last.entries);
    const result = availability(model, hosts);
    const notEvaluable = model.licenceClass === 'unknown' ? 'licence terms not in hand' : '';
    rows.push({ model: model.label, developer: model.developer, weights_downloadable: model.weights, licence: model.licence, licence_class: model.licenceClass,
      first_two_hosts: firstTwo ?? '', first_met_us_provider_level: notEvaluable ? '' : firstProvider ?? '', not_met_before: bracket.provider ?? '',
      days_after_weights: !notEvaluable && firstProvider ? daysBetween(model.weights, firstProvider) : '',
      first_met_us_region_named: notEvaluable ? '' : firstStrict ?? '',
      status_at_cutoff: notEvaluable ? `not evaluable: ${notEvaluable}` : result.met_provider ? (result.met_strict ? 'met (US region named)' : 'met (US-headquartered host)') : 'not met',
      hosts_at_cutoff: hosts.withContext.length, hosts_at_cutoff_names: hosts.withContext.map((group) => group.group).join(';'),
      min_input_usd_per_mtok: round(Math.min(...hosts.withContext.map((group) => group.input)), 3), min_output_usd_per_mtok: round(Math.min(...hosts.withContext.map((group) => group.output)), 3),
      max_context: Math.max(...hosts.withContext.map((group) => group.context)) });
    for (const group of hosts.all) {
      hostRows.push({ model: model.label, host: group.group, providers: [...group.providers].sort().join(';'), listings: group.keys.length,
        first_listed: firstSeen.get(group.group), context: group.context ?? '', context_ok: group.context !== null && group.context >= CONTEXT_MIN,
        min_input_usd_per_mtok: round(group.input, 3), min_output_usd_per_mtok: round(group.output, 3),
        us_basis: group.usRegion ? 'US region named in listing' : group.usProvider ? 'US-headquartered host' : 'not established' });
    }
  }
  const evaluable = rows.filter((row) => row.licence_class !== 'unknown');
  const lags = evaluable.filter((row) => row.days_after_weights !== '').map((row) => row.days_after_weights).sort((a, b) => a - b);
  const summary = { rubric: RUBRIC, cutoff: CUTOFF, source: 'data/raw/litellm-prices (weekly extracts of BerriAI/litellm price registry)',
    snapshots: snapshots.length, first_snapshot: snapshots[0].date, last_snapshot: snapshots.at(-1).date, context_min: CONTEXT_MIN,
    status: 'Availability conditions of the commercial clock only (T8); no workload match exists, so no commercial-clock date is claimed.',
    models: rows.length, evaluable: evaluable.length, met_at_cutoff: evaluable.filter((row) => row.status_at_cutoff.startsWith('met')).length,
    days_after_weights: lags, unclassified_providers: [...unclassified].sort() };
  return { rows, hostRows, summary, files: {
    'data/derived/commercial-availability.csv': csv(rows),
    'data/derived/commercial-availability-hosts.csv': csv(hostRows),
    'data/derived/commercial-availability-summary.json': `${JSON.stringify(summary, null, 2)}\n`,
  } };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check');
  const { files, summary } = await build();
  for (const [path, contents] of Object.entries(files)) {
    const url = new URL(`../${path}`, import.meta.url);
    if (check) {
      if (await readFile(url, 'utf8') !== contents) throw new Error(`${path} is stale; run node tools/evaluate-commercial-availability.mjs`);
    } else await writeFile(url, contents);
  }
  console.log(JSON.stringify(summary, null, 2));
}
