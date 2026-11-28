// Commercial-availability source (rubric T8): weekly snapshots of LiteLLM's community price registry
// (BerriAI/litellm, model_prices_and_context_window.json, MIT), pinned by commit with SHA-256 of each
// full file. Only entries for the Phase 2 open candidates are kept, so the committed extract stays small.
// Run: node tools/fetch-litellm-prices.mjs   (set GITHUB_TOKEN to raise API limits)
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { MODELS } from './evaluate-commercial-availability.mjs';

const REPO = 'BerriAI/litellm';
const FILE = 'model_prices_and_context_window.json';
const OUT = new URL('../data/raw/litellm-prices/', import.meta.url);
const FIRST = '2026-02-07';
const LAST = '2026-11-28';
const FIELDS = ['litellm_provider', 'mode', 'input_cost_per_token', 'output_cost_per_token', 'max_input_tokens', 'max_tokens'];
const headers = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};

async function get(url, json = true) {
  const response = await fetch(url, json ? { headers } : {});
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return json ? response.json() : response.text();
}

// Saturdays from FIRST through LAST, plus LAST itself.
const dates = [];
for (let t = Date.parse(FIRST); t <= Date.parse(LAST); t += 7 * 86400000) dates.push(new Date(t).toISOString().slice(0, 10));
if (dates.at(-1) !== LAST) dates.push(LAST);

const patterns = MODELS.map((model) => [model.id, new RegExp(model.pattern, 'i')]);
const lines = [];
const manifest = [];
let previous = null;
for (const date of dates) {
  const [commit] = await get(`https://api.github.com/repos/${REPO}/commits?path=${FILE}&until=${date}T23:59:59Z&per_page=1`);
  const sha = commit.sha;
  const text = sha === previous?.commit ? previous.text : await get(`https://raw.githubusercontent.com/${REPO}/${sha}/${FILE}`, false);
  const data = JSON.parse(text);
  const entries = {};
  for (const [key, value] of Object.entries(data)) {
    if (!value || typeof value !== 'object') continue;
    const model = patterns.find(([, pattern]) => pattern.test(key))?.[0];
    if (model) entries[key] = { model, ...Object.fromEntries(FIELDS.filter((field) => value[field] !== undefined).map((field) => [field, value[field]])) };
  }
  const fileSha = createHash('sha256').update(text).digest('hex');
  lines.push(JSON.stringify({ date, commit: sha, committed: commit.commit.committer.date, file_sha256: fileSha, entries }));
  manifest.push([date, sha, commit.commit.committer.date, fileSha, Buffer.byteLength(text), Object.keys(entries).length].join(','));
  previous = { commit: sha, text };
}
await mkdir(OUT, { recursive: true });
await writeFile(new URL('snapshots.jsonl', OUT), `${lines.join('\n')}\n`);
await writeFile(new URL('MANIFEST.csv', OUT), `date,commit,committed,file_sha256,file_bytes,entries_kept\n${manifest.join('\n')}\n`);
await writeFile(new URL('SOURCE.md', OUT), `# LiteLLM model price registry — weekly extracts

- **Source:** https://github.com/${REPO}, file \`${FILE}\`. For each date, the last commit touching the file by 23:59 UTC; commits and full-file SHA-256 are listed in \`MANIFEST.csv\`.
- **Retrieved:** ${new Date().toISOString().slice(0, 10)} by \`tools/fetch-litellm-prices.mjs\` (${dates.length} weekly dates, ${FIRST} to ${LAST}).
- **Kept:** entries whose key matches a Phase 2 open candidate in \`tools/evaluate-commercial-availability.mjs\` (\`MODELS\`), with fields ${FIELDS.map((field) => `\`${field}\``).join(', ')}. Values are copied unchanged.
- **Licence:** the file is MIT-licensed (the repository's licence covers everything outside \`litellm/enterprise/\`).
- **What it is:** a community-maintained registry of provider model IDs, list prices and context windows, used by a widely deployed client library. It is a proxy for public availability and list prices, not the providers' own pages; a listing date is an upper bound on when a provider began offering a model.
`);
console.log(`Pinned ${dates.length} weekly extracts (${manifest.at(-1)}).`);
