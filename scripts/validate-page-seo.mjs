/**
 * Validates SEO config: title ≤60, description ≤150, h1 required.
 * Run: node scripts/validate-page-seo.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadAllPageSeoMap } from './parse-page-seo.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TITLE_MAX = 60;
const DESC_MAX = 150;

const errors = [];
const all = loadAllPageSeoMap();

for (const [route, entry] of all) {
  if (!entry.h1?.trim()) errors.push({ route, issue: 'missing h1' });
  if ((entry.title ?? '').length > TITLE_MAX) {
    errors.push({ route, issue: `title length ${entry.title.length}`, value: entry.title });
  }
  if ((entry.description ?? '').length > DESC_MAX) {
    errors.push({
      route,
      issue: `description length ${entry.description.length}`,
      value: entry.description,
    });
  }
}

const blogSlugs = [...fs.readFileSync(path.join(ROOT, 'src/data/blog/posts.ts'), 'utf8').matchAll(/slug:\s*["']([\w-]+)["']/g)].map(
  (x) => x[1],
);
const forumSlugs = [
  ...new Set(
    [...fs.readFileSync(path.join(ROOT, 'src/data/forum.ts'), 'utf8').matchAll(/slug:\s*['"]([\w-]+)['"]/g)]
      .map((x) => x[1])
      .filter((s) => s !== 'string'),
  ),
];

for (const slug of blogSlugs) {
  const p = `/blog/${slug}/`;
  if (!all.has(p)) errors.push({ route: p, issue: 'missing blog SEO' });
}
for (const slug of forumSlugs) {
  const p = `/forum/${slug}/`;
  if (!all.has(p)) errors.push({ route: p, issue: 'missing forum SEO' });
}

const titleToRoutes = new Map();
const descToRoutes = new Map();
const h1ToRoutes = new Map();
for (const [route, entry] of all) {
  const titleKey = (entry.title ?? '').trim().toLowerCase();
  if (titleKey) {
    if (!titleToRoutes.has(titleKey)) titleToRoutes.set(titleKey, []);
    titleToRoutes.get(titleKey).push(route);
  }
  const descKey = (entry.description ?? '').trim().toLowerCase();
  if (descKey) {
    if (!descToRoutes.has(descKey)) descToRoutes.set(descKey, []);
    descToRoutes.get(descKey).push(route);
  }
  const h1Key = (entry.h1 ?? '').trim().toLowerCase();
  if (h1Key) {
    if (!h1ToRoutes.has(h1Key)) h1ToRoutes.set(h1Key, []);
    h1ToRoutes.get(h1Key).push(route);
  }
}
for (const [title, routes] of titleToRoutes) {
  if (routes.length > 1) errors.push({ route: routes.join(', '), issue: 'duplicate title', value: title });
}
for (const [desc, routes] of descToRoutes) {
  if (routes.length > 1) errors.push({ route: routes.join(', '), issue: 'duplicate description', value: desc });
}
for (const [h1, routes] of h1ToRoutes) {
  if (routes.length > 1) errors.push({ route: routes.join(', '), issue: 'duplicate h1', value: h1 });
}

console.log(`Validated ${all.size} SEO routes.`);
if (errors.length) {
  console.error('Failures:');
  for (const e of errors) console.error(e);
  process.exit(1);
}
console.log('SEO validation passed.');