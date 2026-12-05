/**
 * Token overlap between forum and blog titles (maintainer report; use GSC before noindex).
 * Run after: npm run seo:inventory
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const csv = path.join(ROOT, 'docs', 'seo-inventory.csv');

if (!fs.existsSync(csv)) {
  console.error('Missing docs/seo-inventory.csv — run: npm run seo:inventory');
  process.exit(1);
}

function tokens(title) {
  return new Set(
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 3 && !['forum', 'guide', '2026', 'cheats'].includes(w)),
  );
}

function parseCsvLine(line) {
  const cols = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQ) {
      if (c === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (c === '"') inQ = false;
      else cur += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') {
      cols.push(cur);
      cur = '';
    } else cur += c;
  }
  cols.push(cur);
  return cols;
}

const lines = fs.readFileSync(csv, 'utf8').trim().split('\n').slice(1);
const blog = [];
const forum = [];
for (const line of lines) {
  const [route, source, title] = parseCsvLine(line);
  if (source === 'blog' && route !== '/blog/') blog.push({ route, title, tok: tokens(title) });
  if (source === 'forum' && route !== '/forum/') forum.push({ route, title, tok: tokens(title) });
}

const hits = [];
for (const f of forum) {
  for (const b of blog) {
    const shared = [...f.tok].filter((t) => b.tok.has(t));
    if (shared.length >= 2) {
      hits.push({ forum: f.route, blog: b.route, shared: shared.slice(0, 5).join(', ') });
    }
  }
}

hits.sort((a, b) => b.shared.length - a.shared.length);
console.log(`Forum/blog title overlap pairs (≥2 shared tokens): ${hits.length}`);
for (const row of hits.slice(0, 25)) {
  console.log(`  ${row.forum} ↔ ${row.blog} [${row.shared}]`);
}
if (hits.length > 25) console.log(`  … and ${hits.length - 25} more`);