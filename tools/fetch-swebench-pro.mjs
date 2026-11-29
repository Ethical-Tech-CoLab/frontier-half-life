// SWE-Bench Pro per-task source (DATA-REQUESTS R1). Follows scaleapi/SWE-bench_Pro-os traj/README.md:
// results and trajectories are in the public bucket s3://scaleapi-results/swe-bench-pro/. The bucket
// allows anonymous reads, so no AWS account or credentials are used.
// The coordinator sandbox cannot resolve S3, so this runs in GitHub Actions
// (.github/workflows/fetch-swebench-pro.yml), which uploads OUT as an artifact for tools/score-swebench-pro.mjs.
// Saved: the bucket inventory, every per-task test report (…/<instance>/_output.json) with SHA-256,
// run-level files, and one summary line per trajectory read from the file's tail (exit status,
// model_stats, and the model block of replay_config), so the ~120 GB of trajectories are never downloaded.
// Run: node tools/fetch-swebench-pro.mjs [--out DIR] [--tail BYTES] [--concurrency N]
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const BUCKET = 'https://scaleapi-results.s3.amazonaws.com';
const PREFIX = 'swe-bench-pro/';
const MODEL_FIELDS = ['name', 'per_instance_cost_limit', 'total_cost_limit', 'per_instance_call_limit', 'temperature', 'top_p', 'completion_kwargs', 'max_input_tokens', 'max_output_tokens'];
const LARGE_TAIL = 8 * 1024 * 1024;
const FULL_LIMIT = 96 * 1024 * 1024;

const option = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`);
  return at > -1 ? process.argv[at + 1] : fallback;
};

const path = (key) => key.split('/').map(encodeURIComponent).join('/');
const decode = (text) => text.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(target, headers = {}, attempt = 1) {
  try {
    const response = await fetch(`${BUCKET}/${target}`, { headers });
    if (response.ok) return response;
    if (attempt < 5 && (response.status >= 500 || response.status === 429)) throw new Error(`${response.status}`);
    throw Object.assign(new Error(`${response.status} ${target}`), { fatal: true });
  } catch (error) {
    if (error.fatal || attempt >= 5) throw error;
    await sleep(500 * 2 ** attempt);
    return request(target, headers, attempt + 1);
  }
}

export async function list(prefix = PREFIX) {
  const objects = [];
  let token = null;
  do {
    const query = new URLSearchParams({ 'list-type': '2', prefix, 'max-keys': '1000' });
    if (token) query.set('continuation-token', token);
    const xml = await (await request(`?${query}`)).text();
    for (const [, body] of xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)) {
      const field = (name) => decode(body.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? '');
      objects.push({ key: field('Key'), size: Number(field('Size')), etag: field('ETag').replace(/"/g, ''), modified: field('LastModified') });
    }
    token = /<IsTruncated>true<\/IsTruncated>/.test(xml) ? decode(xml.match(/<NextContinuationToken>([\s\S]*?)<\/NextContinuationToken>/)[1]) : null;
  } while (token);
  return objects;
}

async function pool(items, size, worker) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await worker(items[index], index);
    }
  }));
  return results;
}

// Parse the JSON value that starts at `start`; undefined when it runs past the end of the text.
export function valueAt(text, start) {
  let i = start;
  while (/\s/.test(text[i] ?? '')) i += 1;
  const open = text[i];
  if (open === '"') {
    let j = i + 1;
    while (j < text.length && text[j] !== '"') j += text[j] === '\\' ? 2 : 1;
    return j < text.length ? JSON.parse(text.slice(i, j + 1)) : undefined;
  }
  if (open === '{' || open === '[') {
    let depth = 0;
    let inString = false;
    for (let j = i; j < text.length; j += 1) {
      const c = text[j];
      if (inString) {
        if (c === '\\') j += 1;
        else if (c === '"') inString = false;
      } else if (c === '"') inString = true;
      else if (c === '{' || c === '[') depth += 1;
      else if (c === '}' || c === ']') {
        depth -= 1;
        if (depth === 0) return JSON.parse(text.slice(i, j + 1));
      }
    }
    return undefined;
  }
  const scalar = text.slice(i, i + 64).match(/^(-?\d[\d.eE+-]*|true|false|null)/);
  return scalar ? JSON.parse(scalar[1]) : undefined;
}

// Last top-level-looking occurrence of "name": in the text. Keys inside JSON-encoded strings are
// escaped (\"name\":) and cannot match.
export function lastField(text, name) {
  const needle = `"${name}":`;
  const at = text.lastIndexOf(needle);
  if (at < 0) return undefined;
  try {
    return valueAt(text, at + needle.length);
  } catch {
    return undefined;
  }
}

export function summarizeTrajectory(text) {
  let replay = lastField(text, 'replay_config');
  if (typeof replay === 'string') {
    try {
      replay = JSON.parse(replay);
    } catch {
      replay = undefined;
    }
  }
  const model = replay?.agent?.model;
  return {
    exit_status: lastField(text, 'exit_status'),
    model_stats: lastField(text, 'model_stats'),
    swe_agent_version: lastField(text, 'swe_agent_version'),
    agent_type: replay?.agent?.type,
    model: model ? Object.fromEntries(MODEL_FIELDS.filter((field) => field in model).map((field) => [field, model[field]])) : undefined,
  };
}

const complete = (summary) => summary.model_stats !== undefined && summary.model !== undefined;

async function trajectory(object) {
  const tails = [Number(option('tail', 262144)), LARGE_TAIL, FULL_LIMIT];
  let summary = {};
  let read = 0;
  for (const tail of tails) {
    const whole = object.size <= tail;
    const response = await request(path(object.key), whole ? {} : { Range: `bytes=-${tail}` });
    summary = summarizeTrajectory(await response.text());
    read = whole ? object.size : tail;
    if (complete(summary) || whole) break;
  }
  return { bytes_read: read, parse: complete(summary) ? 'ok' : 'partial', ...summary };
}

async function main() {
  const out = option('out', 'swebench-pro-fetch');
  const concurrency = Number(option('concurrency', 32));
  const objects = await list();
  await mkdir(out, { recursive: true });
  await writeFile(join(out, 'inventory.tsv'), ['key\tsize\tetag\tlast_modified', ...objects.map((o) => `${o.key}\t${o.size}\t${o.etag}\t${o.modified}`)].join('\n') + '\n');
  console.log(`listed ${objects.length} objects`);

  const runFiles = objects.filter((o) => o.size > 0 && !o.key.slice(PREFIX.length).split('/').some((part) => part.startsWith('instance_')));
  const outputs = objects.filter((o) => o.key.endsWith('/_output.json'));
  const trajectories = objects.filter((o) => o.key.endsWith('.traj'));

  const save = async (o, folder) => {
    const body = Buffer.from(await (await request(path(o.key))).arrayBuffer());
    const file = join(out, folder, o.key.slice(PREFIX.length));
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, body);
    return `${o.key}\t${o.size}\t${o.etag}\t${o.modified}\t${createHash('sha256').update(body).digest('hex')}`;
  };
  const header = 'key\tsize\tetag\tlast_modified\tsha256';
  await writeFile(join(out, 'run-files.tsv'), [header, ...(await pool(runFiles, concurrency, (o) => save(o, 'run-files')))].join('\n') + '\n');
  console.log(`saved ${runFiles.length} run-level files`);
  await writeFile(join(out, 'outputs.tsv'), [header, ...(await pool(outputs, concurrency, (o) => save(o, 'outputs')))].join('\n') + '\n');
  console.log(`saved ${outputs.length} test reports`);

  let done = 0;
  const lines = await pool(trajectories, concurrency, async (o) => {
    const [run, , instance] = o.key.slice(PREFIX.length).split('/');
    let summary;
    try {
      summary = await trajectory(o);
    } catch (error) {
      summary = { parse: 'error', error: String(error.message ?? error) };
    }
    done += 1;
    if (done % 1000 === 0) console.log(`trajectories ${done}/${trajectories.length}`);
    return JSON.stringify({ run, instance_id: instance, key: o.key, size: o.size, etag: o.etag, last_modified: o.modified, ...summary });
  });
  await writeFile(join(out, 'trajectories.jsonl'), lines.join('\n') + '\n');
  const parsed = lines.map((line) => JSON.parse(line).parse);
  console.log(`trajectories: ${parsed.filter((p) => p === 'ok').length} ok, ${parsed.filter((p) => p === 'partial').length} partial, ${parsed.filter((p) => p === 'error').length} error`);
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
