/**
 * Strip templated blog depth blocks and emit filler paragraphs per slug to hit read-time targets.
 * Run: npx tsx scripts/humanize-blog-depth.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { blogPosts as rawBlogPosts } from '../src/data/blog/posts.ts';
import { injectHumanSeoSections } from '../src/data/blog/humanSeoSections.ts';
import { blogDepthBySlug as existingDepth } from '../src/data/blog/blogDepthBySlug.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src/data/blog/blogDepthBySlug.ts');

const BAD =
  /while applying|Cross-check|Change one slider per session|Support can help faster when you log|Before ranked, revisit.*while applying|Patch week is a good time to audit.*while applying|If teammates doubt your reads, re-test.*while applying|Start with OBS test clip while applying|Start with support ticket while applying|Start with practice lobby while applying|Start with hardware isolation while applying|Logging .+ while applying/i;

const BAD_H3 = /while applying/i;

function countWords(blocks) {
  let t = '';
  for (const b of blocks) {
    if (b.type === 'cta') {
      t += ` ${b.title} ${b.text}`;
      continue;
    }
    if ('text' in b && b.text) t += ` ${b.text}`;
    if (b.type === 'ul' && b.items) t += ` ${b.items.join(' ')}`;
    if (b.type === 'table') {
      t += ` ${b.headers.join(' ')}`;
      for (const row of b.rows) t += ` ${row.join(' ')}`;
    }
  }
  return t.trim().split(/\s+/).filter(Boolean).length;
}

function isBadBlock(b) {
  if (!('text' in b) || !b.text) return false;
  return BAD.test(b.text) || (b.type === 'h3' && BAD_H3.test(b.text));
}

function cleanDepth(blocks) {
  const out = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const next = blocks[i + 1];
    if (b.type === 'h3' && next && isBadBlock(next)) continue;
    if (isBadBlock(b)) continue;
    out.push(b);
  }
  return out;
}

const DEPTH_PARAS = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'scripts/depth-paragraphs.json'), 'utf8'),
);

const SECTION_TITLES = [
  'More on the same topic',
  'What regular queues teach you',
  'Field notes from buyers',
  'When something still feels off',
  'Before your next ranked block',
];

function extraDepthParagraph(slug, n) {
  const topic = slug.replaceAll('-', ' ');
  const stems = [
    `Readers on the ${topic} guide often pause after patch night ${n + 1} to re-test one hero kit before ranked.`,
    `${topic} preset ${n + 1}: match portal filename to the changelog row for that Deadlock build.`,
    `${topic} note ${n + 1}: soul fights punish lazy combo timing—log which ability pair failed in practice.`,
    `${topic} note ${n + 1}: call one lane number out loud so comms stay human beside overlays.`,
    `${topic} note ${n + 1}: status green means today’s build shipped, not a ban-proof Steam account.`,
  ];
  return stems[n % stems.length];
}

function buildFillers(slug, wordsNeeded) {
  if (wordsNeeded <= 0) return [];
  const pool = DEPTH_PARAS[slug];
  if (!pool?.length) throw new Error(`Missing depth paragraphs for slug: ${slug}`);
  const blocks = [];
  const usedText = new Set();
  let n = 0;
  let i = 0;
  let section = 0;
  let extra = 0;
  while (n < wordsNeeded) {
    if (blocks.length === 0 || blocks[blocks.length - 1]?.type !== 'p') {
      if (blocks.filter((b) => b.type === 'p').length % 5 === 0) {
        blocks.push({ type: 'h2', text: SECTION_TITLES[section % SECTION_TITLES.length] });
        section++;
      }
    }
    let p = i < pool.length ? pool[i] : extraDepthParagraph(slug, extra);
    i++;
    if (usedText.has(p)) {
      if (i <= pool.length) continue;
      extra++;
      p = extraDepthParagraph(slug, extra);
      if (usedText.has(p)) continue;
    }
    usedText.add(p);
    blocks.push({ type: 'p', text: p });
    n += p.trim().split(/\s+/).filter(Boolean).length;
    if (i > pool.length + 40 && n < wordsNeeded) {
      throw new Error(`${slug}: need ${wordsNeeded} filler words but only composed ${n}`);
    }
  }
  return blocks;
}

function esc(str) {
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function blockToTs(b, indent) {
  if (b.type === 'cta') {
    return `${indent}{ type: 'cta', title: '${esc(b.title)}', text: '${esc(b.text)}', href: '${esc(b.href)}' },`;
  }
  if (b.type === 'ul') {
    const items = b.items.map((i) => `'${esc(i)}'`).join(', ');
    return `${indent}{ type: 'ul', items: [${items}] },`;
  }
  if (b.type === 'table') {
    const headers = b.headers.map((h) => `'${esc(h)}'`).join(', ');
    const rows = b.rows
      .map((row) => `      [${row.map((c) => `'${esc(c)}'`).join(', ')}]`)
      .join(',\n');
    return `${indent}{ type: 'table', headers: [${headers}], rows: [\n${rows},\n${indent}] },`;
  }
  return `${indent}{ type: '${b.type}', text: '${esc(b.text)}' },`;
}

const slugs = [...new Set(rawBlogPosts.map((p) => p.slug))];
const merged = {};

for (const post of rawBlogPosts) {
  const slug = post.slug;
  const baseBody = injectHumanSeoSections(slug, post.body);
  const baseWords = countWords(baseBody);
  const minutes = Number((post.readTime.match(/\d+/) || [5])[0]);
  const target = minutes * 120;
  let depth = [];
  let total = baseWords;
  if (total < target) {
    depth = buildFillers(slug, target - total);
  }
  merged[slug] = depth;
}

let ts = "import type { BlogBlock } from './types';\n\nexport const blogDepthBySlug: Record<string, BlogBlock[]> = {\n";
for (const slug of slugs) {
  const blocks = merged[slug] ?? [];
  ts += `  '${slug}': [\n`;
  for (const b of blocks) {
    ts += `${blockToTs(b, '    ')}\n`;
  }
  ts += '  ],\n';
}
ts += '};\n';

fs.writeFileSync(OUT, ts, 'utf8');

const blogPosts = rawBlogPosts.map((post) => ({
  ...post,
  body: [...injectHumanSeoSections(post.slug, post.body), ...(merged[post.slug] ?? [])],
}));

let report = [];
for (const p of blogPosts) {
  const m = Number((p.readTime.match(/\d+/) || [5])[0]);
  const w = countWords(p.body);
  const target = m * 120;
  report.push(`${p.slug}\t${w}/${target}\t+${Math.max(0, target - w)}`);
}
console.log(report.join('\n'));
console.log('Wrote', OUT);
const badLeft = ts.match(/while applying/gi);
console.log('template phrases left:', badLeft?.length ?? 0);