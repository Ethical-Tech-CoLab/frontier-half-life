// SWE-Bench Pro leaderboard aggregates (SRC-037): extracts the rows Scale's leaderboard pages embed in their
// server-rendered payload, from captures made by tools/capture-web.mjs in GitHub Actions. Page bodies stay in
// the workflow artifact. Only the factual fields the benchmark clock needs are committed, each with the
// SHA-256 of the capture it came from.
// Kept: SWE-Bench Pro (V1) Public tab; SWE-Bench Pro V2 Full and HARD tabs; the V2 blog's resolved counts.
// Not kept: the V1 Private tab (no open-weight model in it), which is only counted.
// Run: node tools/extract-scale-leaderboard.mjs --capture DIR [--capture DIR ...]
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = new URL('../data/raw/swebench-pro-leaderboard/', import.meta.url);
export const PAGES = Object.freeze({
  v1: 'https://labs.scale.com/leaderboard/swe_bench_pro',
  v2: 'https://labs.scale.com/leaderboard/swe_bench_pro_public_v2',
  blog: 'https://labs.scale.com/blog/swe-bench-pro-v2',
});
const KEEP = new Set(['v1/public', 'v2/full', 'v2/hard']);

// The React Server Components payload is pushed as JSON strings: self.__next_f.push([1,"..."]).
export function payload(html) {
  return [...html.matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)].map((m) => JSON.parse(m[1])).join('');
}

// Every {"leaderboardTitle": ..., "variants": [...]} object in the payload.
export function boards(text) {
  const out = [];
  for (const m of text.matchAll(/"leaderboardTitle":"([^"]+)","variants":/g)) {
    let depth = 0;
    let inString = false;
    for (let i = m.index + m[0].length; i < text.length; i += 1) {
      const c = text[i];
      if (inString) {
        if (c === '\\') i += 1;
        else if (c === '"') inString = false;
      } else if (c === '"') inString = true;
      else if (c === '[') depth += 1;
      else if (c === ']' && --depth === 0) {
        out.push({ title: m[1], variants: JSON.parse(text.slice(m.index + m[0].length, i + 1)) });
        break;
      }
    }
  }
  return out;
}

// V1 labels mark mini-swe-agent with "*" (all others ran SWE-agent, per the page legend); V2 labels name
// the harness in parentheses and end with the reasoning effort.
export function parseLabel(board, label) {
  if (board === 'v1') {
    const harness = label.includes('*') ? 'mini-swe-agent' : 'swe-agent';
    const clean = label.replace('*', '').trim();
    const effort = clean.match(/\(([^)]*)\)\s*$/)?.[1] ?? '';
    return { harness, model_label: clean.replace(/\s*\([^)]*\)\s*$/, '').trim(), effort };
  }
  const m = label.match(/^(.*?)\s*\(([^)]+)\)\s*(\S*)$/);
  if (!m) throw new Error(`unparsed V2 label: ${label}`);
  const harness = { 'Claude Code': 'claude-code', Codex: 'codex', 'mini-swe-agent': 'mini-swe-agent' }[m[2]];
  if (!harness) throw new Error(`unknown harness in ${label}`);
  return { harness, model_label: m[1].trim(), effort: m[3] };
}

// "Resolved counts — public, then private: Claude Opus 5 638/642 and 222/272; ..."
export function blogCounts(text) {
  const sentence = text.match(/Resolved counts[^:]*:(.*?\d+\/\d+ and \d+\/\d+)\.(?:\s|$)/)?.[1];
  if (!sentence) throw new Error('blog resolved-counts sentence not found');
  return sentence.split(';').map((part) => {
    const m = part.trim().match(/^(.+?)\s+(\d+)\/(\d+)\s+and\s+(\d+)\/(\d+)$/);
    if (!m) throw new Error(`unparsed count: ${part}`);
    return { model_label: m[1], public_resolved: Number(m[2]), public_tasks: Number(m[3]), private_resolved: Number(m[4]), private_tasks: Number(m[5]) };
  });
}

const cell = (value) => { const text = String(value ?? ''); return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text; };
const toCsv = (rows) => `${Object.keys(rows[0]).join(',')}\n${rows.map((row) => Object.values(row).map(cell).join(',')).join('\n')}\n`;
const sha256 = (data) => createHash('sha256').update(data).digest('hex');

async function main() {
  const dirs = process.argv.flatMap((arg, i, all) => (all[i - 1] === '--capture' ? [arg] : []));
  if (!dirs.length) throw new Error('usage: node tools/extract-scale-leaderboard.mjs --capture DIR [--capture DIR]');
  const captures = [];
  for (const dir of dirs) for (const entry of JSON.parse(await readFile(join(dir, 'index.json'), 'utf8'))) captures.push({ dir, ...entry });
  const pick = (url) => {
    const found = captures.find((c) => c.url === url && c.status === 200);
    if (!found) throw new Error(`no successful capture of ${url}`);
    return found;
  };
  const rows = [];
  const captureRows = [];
  const counts = {};
  for (const [board, url] of [['v1', PAGES.v1], ['v2', PAGES.v2]]) {
    const capture = pick(url);
    const html = await readFile(join(capture.dir, `${capture.name}.raw`));
    if (sha256(html) !== capture.raw_sha256) throw new Error(`capture hash mismatch: ${url}`);
    captureRows.push({ page: board, url, final_url: capture.final_url, captured_at: capture.captured_at, status: capture.status, raw_bytes: capture.raw_bytes, raw_sha256: capture.raw_sha256 });
    const found = boards(payload(html.toString('utf8')));
    if (found.length !== 1) throw new Error(`expected one leaderboard on ${url}, found ${found.length}`);
    for (const variant of found[0].variants) {
      counts[`${board}/${variant.key}`] = variant.entries.length;
      if (!KEEP.has(`${board}/${variant.key}`)) continue;
      for (const e of variant.entries) {
        rows.push({ board, tab: variant.key, rank: e.rank, label: e.model, ...parseLabel(board, e.model), company: e.company,
          score_pct: e.score, ci_half_width_pct: e.confidenceInterval_upper, posted: e.createdAt.slice(0, 10), api_id: e.version, deprecated: e.deprecated,
          capture_sha256: capture.raw_sha256 });
      }
    }
  }
  const blog = pick(PAGES.blog);
  const blogDom = await readFile(join(blog.dir, `${blog.name}.dom.html`), 'utf8');
  const blogText = blogDom.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
  captureRows.push({ page: 'blog', url: PAGES.blog, final_url: blog.final_url, captured_at: blog.captured_at, status: blog.status, raw_bytes: blog.dom_bytes, raw_sha256: blog.dom_sha256 });
  const blogRows = blogCounts(blogText).map((row) => ({ ...row, published: '2026-09-22', capture_sha256: blog.dom_sha256 }));

  await mkdir(OUT, { recursive: true });
  const files = {
    'rows.csv': toCsv(rows),
    'blog-v2-counts.csv': toCsv(blogRows),
    'captures.csv': toCsv(captureRows),
    'tab-counts.json': `${JSON.stringify(counts, null, 2)}\n`,
  };
  const manifest = [];
  for (const [path, contents] of Object.entries(files)) {
    await writeFile(new URL(path, OUT), contents);
    manifest.push({ path, sha256: sha256(Buffer.from(contents)), bytes: Buffer.byteLength(contents) });
  }
  await writeFile(new URL('MANIFEST.csv', OUT), toCsv(manifest));
  console.log(counts, rows.length, 'rows kept;', blogRows.length, 'blog rows');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
