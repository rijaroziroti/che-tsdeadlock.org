/**
 * Copy self-hosted Manrope + Rajdhani woff2 into public/fonts/ (run after npm install).
 */
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'fonts');
const nm = path.join(root, 'node_modules');

const files = [
  ['@fontsource/manrope/files/manrope-latin-400-normal.woff2', 'manrope-latin-400.woff2'],
  ['@fontsource/manrope/files/manrope-latin-500-normal.woff2', 'manrope-latin-500.woff2'],
  ['@fontsource/manrope/files/manrope-latin-600-normal.woff2', 'manrope-latin-600.woff2'],
  ['@fontsource/rajdhani/files/rajdhani-latin-600-normal.woff2', 'rajdhani-latin-600.woff2'],
  ['@fontsource/rajdhani/files/rajdhani-latin-700-normal.woff2', 'rajdhani-latin-700.woff2'],
];

mkdirSync(outDir, { recursive: true });

let copied = 0;
for (const [pkgRel, destName] of files) {
  const src = path.join(nm, pkgRel);
  if (!existsSync(src)) {
    console.error(`Missing ${src} — run: npm i -D @fontsource/manrope @fontsource/rajdhani`);
    process.exit(1);
  }
  copyFileSync(src, path.join(outDir, destName));
  copied += 1;
}

console.log(`Copied ${copied} font files to public/fonts/`);