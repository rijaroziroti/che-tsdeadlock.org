import { blogPosts } from '../src/data/blog.ts';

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

let total = 0;
for (const p of blogPosts) {
  const m = Number((p.readTime.match(/\d+/) || [5])[0]);
  const w = countWords(p.body);
  const target = Math.round(m * 120);
  total += Math.max(0, target - w);
  console.log(`${p.slug}\t${m}m\t${w}w\ttarget ${target}\t+${Math.max(0, target - w)}`);
}
console.log('total words to add approx', total);