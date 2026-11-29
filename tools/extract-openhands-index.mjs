// OpenHands Index per-instance results (SRC-040): SWE-bench Verified (500 instances) run with the OpenHands
// agent, one row per (model, instance) with resolved and cost, from OpenHands/openhands-index-results
// (README: MIT) at a pinned commit, read from the GitHub tarball. Other task sets in the index (SWT-bench,
// GAIA, commit0, multimodal) are outside rubric 0.4.2 and are not kept.
// Run: node tools/extract-openhands-index.mjs --repo DIR
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const REPO = 'OpenHands/openhands-index-results';
export const COMMIT = '3015ac612e7196f428e6e8a3948965d32d9a3331';
const OUT = new URL('../data/raw/openhands-index/', import.meta.url);
const META = ['model', 'openness', 'release_date', 'agent_version', 'parameter_count_b', 'active_parameter_count_b', 'input_price', 'output_price', 'cache_read_price', 'submission_time'];
const sha256 = (data) => createHash('sha256').update(data).digest('hex');
const cell = (value) => { const text = String(value ?? ''); return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text; };
const toCsv = (rows) => `${Object.keys(rows[0]).join(',')}\n${rows.map((row) => Object.values(row).map(cell).join(',')).join('\n')}\n`;

async function main() {
  const at = process.argv.indexOf('--repo');
  const repo = at > -1 ? process.argv[at + 1] : null;
  if (!repo) throw new Error('usage: node tools/extract-openhands-index.mjs --repo DIR');
  const models = [];
  const instances = [];
  for (const dir of (await readdir(join(repo, 'results'))).sort()) {
    let meta;
    let scores;
    let perInstance;
    try {
      meta = JSON.parse(await readFile(join(repo, 'results', dir, 'metadata.json'), 'utf8'));
      scores = JSON.parse(await readFile(join(repo, 'results', dir, 'scores.json'), 'utf8'));
      perInstance = await readFile(join(repo, 'results', dir, 'instance_results', 'swe-bench.json'), 'utf8');
    } catch {
      continue; // directory without SWE-bench results
    }
    const score = scores.find((s) => s.benchmark === 'swe-bench');
    const results = JSON.parse(perInstance);
    const ids = Object.keys(results).sort();
    models.push({ directory: dir, ...Object.fromEntries(META.map((key) => [key, meta[key] ?? ''])),
      swe_bench_agent_version: score?.agent_version ?? '', swe_bench_submission_time: score?.submission_time ?? '',
      published_score: score?.score ?? '', published_cost_per_instance: score?.cost_per_instance ?? '',
      instances: ids.length, resolved: ids.filter((id) => results[id].resolved === true).length,
      zero_cost_instances: ids.filter((id) => !results[id].cost).length, file_sha256: sha256(perInstance) });
    for (const id of ids) instances.push({ directory: dir, instance_id: id, resolved: Number(results[id].resolved === true), cost_usd: results[id].cost ?? '' });
  }
  await mkdir(OUT, { recursive: true });
  const files = { 'models.csv': toCsv(models), 'swe-bench-instances.csv': toCsv(instances) };
  const manifest = [];
  for (const [path, contents] of Object.entries(files)) {
    await writeFile(new URL(path, OUT), contents);
    manifest.push({ path, sha256: sha256(contents), bytes: Buffer.byteLength(contents) });
  }
  await writeFile(new URL('MANIFEST.csv', OUT), toCsv(manifest));
  console.log({ models: models.length, instances: instances.length });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
