import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');

function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, acc);
    else if (ent.name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

const issues = { titleLong: [], descLong: [], titleMissing: [], descMissing: [] };

for (const file of walk(dist)) {
  const html = fs.readFileSync(file, 'utf8');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/name="description" content="([^"]*)"/)?.[1];
  const rel = path.relative(dist, file).replace(/\\/g, '/');

  const titleDecoded = title
    ? title
        .replace(/&amp;/g, '&')
        .replace(/&apos;/g, "'")
        .replace(/&#39;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
    : '';

  if (!title) issues.titleMissing.push(rel);
  else if (titleDecoded.length > 60) {
    issues.titleLong.push({ rel, len: titleDecoded.length, title: titleDecoded });
  }

  if (!desc) issues.descMissing.push(rel);
  else if (desc.length > 150) issues.descLong.push({ rel, len: desc.length });
}

console.log(JSON.stringify(issues, null, 2));