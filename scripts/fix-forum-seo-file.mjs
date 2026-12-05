import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const seoPath = path.join(ROOT, 'src/config/pageSeoForum.ts');
let text = fs.readFileSync(seoPath, 'utf8');

const corruptMarker = text.search(/\n[^\n]*\/\/ 50 new entries/);
if (corruptMarker > 0) {
  text = text.slice(0, corruptMarker).trimEnd();
}
// Also strip null-byte corrupted region if present
const nullIdx = text.indexOf('\u0000');
if (nullIdx > 0) text = text.slice(0, nullIdx).trimEnd();

if (!text.endsWith('};')) {
  text = `${text}\n};\n`;
}

fs.writeFileSync(seoPath, text, 'utf8');
console.log('Trimmed corrupted forum SEO tail.');