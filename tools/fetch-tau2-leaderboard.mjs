// Phase 1 fetcher: τ²-bench text leaderboard submissions (the "text" and "legacy" tabs of the
// leaderboard manifest) from sierra-research/tau2-bench, pinned to one commit, with SHA-256 checksums.
// Trajectories are hosted on S3 and are not fetched; comparisons from these files are unpaired.
// Run: node tools/fetch-tau2-leaderboard.mjs   (set GITHUB_TOKEN to raise API limits)
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';

const REPO = 'sierra-research/tau2-bench';
const OUT = new URL('../data/raw/tau2-leaderboard/', import.meta.url);
const headers = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};

async function get(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response;
}

const commit = (await (await get(`https://api.github.com/repos/${REPO}/commits/main`, { headers })).json()).sha;
const base = `https://raw.githubusercontent.com/${REPO}/${commit}/web/leaderboard/public/submissions/`;
const manifestText = await (await get(`${base}manifest.json`)).text();
const manifest = JSON.parse(manifestText);
const names = [...manifest.submissions, ...manifest.legacy_submissions].sort();
const rows = [];
const record = async (path, body) => {
  await mkdir(new URL(path.includes('/') ? `${path.slice(0, path.lastIndexOf('/'))}/` : './', OUT), { recursive: true });
  await writeFile(new URL(path, OUT), body);
  rows.push({ path, sha256: createHash('sha256').update(body).digest('hex'), bytes: Buffer.byteLength(body), source_url: `${base}${path}` });
};
await record('manifest.json', manifestText);
for (const name of names) await record(`${name}/submission.json`, await (await get(`${base}${name}/submission.json`)).text());
await writeFile(new URL('MANIFEST.csv', OUT), `path,sha256,bytes,source_url\n${rows.map((row) => [row.path, row.sha256, row.bytes, row.source_url].join(',')).join('\n')}\n`);
await writeFile(new URL('SOURCE.md', OUT), `# τ²-bench text leaderboard submissions — pinned copy

- **Source:** https://github.com/${REPO} at commit \`${commit}\`, directory \`web/leaderboard/public/submissions/\`.
- **Retrieved:** ${new Date().toISOString().slice(0, 10)} by \`tools/fetch-tau2-leaderboard.mjs\`.
- **Selection:** every submission listed in the manifest's \`submissions\` (text) and \`legacy_submissions\` tabs (${names.length} submissions). Voice tabs are not copied.
- **Not copied:** trajectories (hosted on S3 by the maintainers, unreachable from the build environment), so per-task pairing is unavailable.
- **Task counts** (\`base\` split, \`data/tau2/domains/*/split_tasks.json\` at the same commit): airline 50, retail 114, telecom 114; \`banking_knowledge\` has 97 task files.
- **Licence:** the repository is MIT. Files are copied unchanged; see \`MANIFEST.csv\` for SHA-256 checksums and source URLs.
- **Use:** τ²-bench benchmark clock under rubric 0.4.0 (published rows, unpaired, single submissions; run variance unmeasured beyond the four trials each row averages).
`);
console.log(`Pinned ${names.length} τ²-bench text submissions at ${commit}.`);
