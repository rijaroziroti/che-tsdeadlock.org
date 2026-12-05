/**
 * Parse pageSeo*.ts route entries for validation and inventory export.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

let cachedHomeH1;

export function getHomeHeroH1() {
  if (cachedHomeH1 !== undefined) return cachedHomeH1;
  const text = fs.readFileSync(path.join(ROOT, 'src/config/homeCopy.ts'), 'utf8');
  cachedHomeH1 =
    text.match(/export const HOME_HERO_H1 = '((?:\\'|[^'])*)'/)?.[1]?.replace(/\\'/g, "'") ?? '';
  return cachedHomeH1;
}

/** Matches '/', '/blog/foo/', etc. */
const ROUTE_RE = /'(\/(?:[^']*\/)?)':\s*\{/g;

export function parseSeoFromTs(relPath) {
  const text = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  const entries = [];
  let m;
  while ((m = ROUTE_RE.exec(text))) {
    const route = m[1];
    const slice = text.slice(m.index, m.index + 900);
    const title = slice.match(/title:\s*'((?:\\'|[^'])*)'/)?.[1]?.replace(/\\'/g, "'");
    const description =
      slice.match(/description:\s*\n\s*'((?:\\'|[^'])*)'/)?.[1] ??
      slice.match(/description:\s*'((?:\\'|[^'])*)'/)?.[1];
    const descriptionText = description?.replace(/\\'/g, "'");
    let h1 = '';
    if (/h1:\s*HOME_HERO_H1/.test(slice)) {
      h1 = getHomeHeroH1();
    } else {
      h1 = slice.match(/h1:\s*'((?:\\'|[^'])*)'/)?.[1]?.replace(/\\'/g, "'") ?? '';
    }
    if (title && descriptionText) {
      entries.push({ route, title, description: descriptionText, h1: h1 ?? '' });
    }
  }
  return entries;
}

export function loadAllPageSeoMap() {
  const all = new Map();
  for (const rel of ['src/config/pageSeo.ts', 'src/config/pageSeoBlog.ts', 'src/config/pageSeoForum.ts']) {
    for (const entry of parseSeoFromTs(rel)) {
      all.set(entry.route, entry);
    }
  }
  return all;
}