// Captures public web pages that the build sandbox cannot resolve (for example scale.com), for later
// extraction of facts. Runs in GitHub Actions (.github/workflows/capture-web.yml) and writes an artifact
// only: page bodies are third-party content and are never committed; extracted facts are, with the
// SHA-256 of the capture they came from.
// For each URL: the raw HTTP response (status, final URL, selected headers, body) and, when Chrome is
// available, the DOM after scripts ran (--dump-dom), since leaderboard pages may render client-side.
// Run: node tools/capture-web.mjs --out DIR URL...
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const HEADERS = ['content-type', 'last-modified', 'etag', 'date', 'x-robots-tag', 'cache-control'];
const sha256 = (data) => createHash('sha256').update(data).digest('hex');
// Readable prefix plus a hash of the full URL, so long URLs that share a prefix cannot overwrite each other.
export const slug = (url) => `${url.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '').slice(0, 100)}_${createHash('sha256').update(url).digest('hex').slice(0, 10)}`;

async function raw(url) {
  const response = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (compatible; frontier-half-life research capture; +https://github.com/Ethical-Tech-CoLab/frontier-half-life)' } });
  const body = Buffer.from(await response.arrayBuffer());
  return { status: response.status, final_url: response.url, headers: Object.fromEntries(HEADERS.map((h) => [h, response.headers.get(h)]).filter(([, v]) => v)), body };
}

async function rendered(url) {
  for (const binary of ['google-chrome', 'chromium-browser', 'chromium']) {
    try {
      const { stdout } = await run(binary, ['--headless=new', '--no-sandbox', '--disable-gpu', '--virtual-time-budget=20000', '--run-all-compositor-stages-before-draw', '--dump-dom', url], { maxBuffer: 64 * 1024 * 1024, timeout: 120000 });
      return { binary, body: Buffer.from(stdout) };
    } catch (error) {
      if (error.code !== 'ENOENT') return { binary, error: String(error.message).slice(0, 300) };
    }
  }
  return { error: 'no Chrome binary found' };
}

async function main() {
  const at = process.argv.indexOf('--out');
  const out = at > -1 ? process.argv[at + 1] : 'web-capture';
  const urls = process.argv.slice(2).filter((arg, i, all) => arg !== '--out' && all[i - 1] !== '--out');
  await mkdir(out, { recursive: true });
  const index = [];
  for (const url of urls) {
    const name = slug(url);
    const entry = { url, name, captured_at: new Date().toISOString() };
    try {
      const r = await raw(url);
      await writeFile(join(out, `${name}.raw`), r.body);
      Object.assign(entry, { status: r.status, final_url: r.final_url, headers: r.headers, raw_bytes: r.body.length, raw_sha256: sha256(r.body) });
    } catch (error) {
      entry.raw_error = String(error.message ?? error);
    }
    const dom = await rendered(url);
    if (dom.body) {
      await writeFile(join(out, `${name}.dom.html`), dom.body);
      Object.assign(entry, { dom_bytes: dom.body.length, dom_sha256: sha256(dom.body), dom_binary: dom.binary });
    } else entry.dom_error = dom.error;
    index.push(entry);
    console.log(JSON.stringify({ url, status: entry.status, raw_bytes: entry.raw_bytes, dom_bytes: entry.dom_bytes, error: entry.raw_error ?? entry.dom_error }));
  }
  await writeFile(join(out, 'index.json'), `${JSON.stringify(index, null, 2)}\n`);
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
