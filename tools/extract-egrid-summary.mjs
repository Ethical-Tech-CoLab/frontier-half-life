// Extract eGRID2023 (rev2) subregion and state output emission rates from EPA's summary-table workbook (SRC-047).
// The workbook is US government work, committed under data/raw/egrid-2023 and pinned by SHA-256.
// Usage: node tools/extract-egrid-summary.mjs [--check]
import { readFile, writeFile } from 'node:fs/promises';
import { inflateRawSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const DIR = 'data/raw/egrid-2023';
export const WORKBOOK = `${DIR}/summary_tables_rev2.xlsx`;
export const WORKBOOK_SHA256 = '3c8c429110f08ccdc9b32707eb0784e3528a3ecd2706637168dc11457c5f1a47';

// Minimal ZIP reader: central directory, stored or deflated entries.
export function unzip(buffer) {
  let end = buffer.length - 22;
  while (end >= 0 && buffer.readUInt32LE(end) !== 0x06054b50) end -= 1;
  if (end < 0) throw new Error('not a zip file');
  const count = buffer.readUInt16LE(end + 10);
  let offset = buffer.readUInt32LE(end + 16);
  const files = new Map();
  for (let i = 0; i < count; i += 1) {
    const method = buffer.readUInt16LE(offset + 10);
    const size = buffer.readUInt32LE(offset + 20);
    const nameLength = buffer.readUInt16LE(offset + 28);
    const extra = buffer.readUInt16LE(offset + 30);
    const comment = buffer.readUInt16LE(offset + 32);
    const local = buffer.readUInt32LE(offset + 42);
    const name = buffer.toString('utf8', offset + 46, offset + 46 + nameLength);
    const start = local + 30 + buffer.readUInt16LE(local + 26) + buffer.readUInt16LE(local + 28);
    const data = buffer.subarray(start, start + size);
    files.set(name, method === 0 ? data : inflateRawSync(data));
    offset += 46 + nameLength + extra + comment;
  }
  return files;
}

const decode = (text) => text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const column = (ref) => [...ref.replace(/\d+/g, '')].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;

export function readSheets(buffer) {
  const files = unzip(buffer);
  const text = (name) => files.get(name)?.toString('utf8') ?? '';
  const shared = [...text('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)]
    .map((m) => decode([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join('')));
  const rels = Object.fromEntries([...text('xl/_rels/workbook.xml.rels').matchAll(/<Relationship[^>]*Id="([^"]+)"[^>]*Target="([^"]+)"/g)].map((m) => [m[1], m[2]]));
  const sheets = {};
  for (const m of text('xl/workbook.xml').matchAll(/<sheet [^>]*name="([^"]+)"[^>]*r:id="([^"]+)"/g)) {
    const target = rels[m[2]].replace(/^\/?(xl\/)?/, 'xl/');
    const rows = [];
    for (const row of text(target).matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)) {
      const cells = [];
      for (const c of row[1].matchAll(/<c r="([A-Z]+\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const type = /t="(\w+)"/.exec(c[2])?.[1];
        const raw = /<v>([\s\S]*?)<\/v>/.exec(c[3] ?? '')?.[1] ?? /<t[^>]*>([\s\S]*?)<\/t>/.exec(c[3] ?? '')?.[1];
        if (raw === undefined) continue;
        cells[column(c[1])] = type === 's' ? shared[Number(raw)] : type === 'str' || type === 'inlineStr' ? decode(raw) : Number(raw);
      }
      rows.push(cells);
    }
    sheets[decode(m[1])] = rows;
  }
  return sheets;
}

const isCode = (value) => typeof value === 'string' && /^[A-Z][A-Z.]{1,4}$/.test(value);

export async function extract() {
  const buffer = await readFile(resolve(root, WORKBOOK));
  const sha = createHash('sha256').update(buffer).digest('hex');
  if (sha !== WORKBOOK_SHA256) throw new Error(`workbook hash ${sha} does not match the pinned edition`);
  const sheets = readSheets(buffer);
  const t1 = sheets['Table 1'].filter((row) => isCode(row[1]) && typeof row[3] === 'number');
  const t3 = sheets['Table 3'].filter((row) => isCode(row[1]) && typeof row[2] === 'number');
  const header1 = sheets['Table 1'].find((row) => row.includes('Non-baseload output emission rates'));
  if (!header1 || header1.indexOf('Non-baseload output emission rates') !== 10) throw new Error('Table 1 layout changed');
  const subregions = t1.map((row) => ({ subregion: row[1], name: row[2], co2_lb_per_mwh: row[3], co2e_lb_per_mwh: row[6], nonbaseload_co2_lb_per_mwh: row[10] }));
  const states = t3.map((row) => ({ state: row[1], co2_lb_per_mwh: row[2], co2e_lb_per_mwh: row[5] }));
  return { subregions, states, sha };
}

const csv = (rows) => `${Object.keys(rows[0]).join(',')}\n${rows.map((row) => Object.values(row).map((v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v)).join(',')).join('\n')}\n`;

export async function build() {
  const { subregions, states, sha } = await extract();
  return { subregions, states, files: {
    [`${DIR}/subregion-rates.csv`]: csv(subregions),
    [`${DIR}/state-rates.csv`]: csv(states),
    [`${DIR}/MANIFEST.csv`]: `file,sha256\nsummary_tables_rev2.xlsx,${sha}\n`,
  } };
}

async function main() {
  const { files } = await build();
  const check = process.argv.includes('--check');
  let stale = 0;
  for (const [path, contents] of Object.entries(files)) {
    if (check) {
      if ((await readFile(resolve(root, path), 'utf8').catch(() => '')) !== contents) { stale += 1; console.error(`stale: ${path}`); }
    } else await writeFile(resolve(root, path), contents);
  }
  if (check && stale) process.exit(1);
  console.log(check ? 'eGRID extract is current.' : 'Wrote eGRID extract.');
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
