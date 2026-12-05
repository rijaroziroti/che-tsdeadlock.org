/** Copy INDEXNOW_KEY verification file into public/ (and dist/ if present). */
import fs from 'node:fs';
import path from 'node:path';
import { resolveIndexNowKey } from './resolve-indexnow-key.mjs';

const key = resolveIndexNowKey();
if (!key) {
  console.log('IndexNow key file: skipped (INDEXNOW_KEY not set).');
  process.exit(0);
}

const root = process.cwd();
const publicDir = path.join(root, 'public');
const publicFile = path.join(publicDir, `${key}.txt`);
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(publicFile, key, 'utf8');

/** Remove legacy IndexNow verification files so only the active key is served. */
const keyPattern = /^[a-f0-9]{32}\.txt$/i;
for (const name of fs.readdirSync(publicDir)) {
  if (keyPattern.test(name) && name !== `${key}.txt`) {
    fs.unlinkSync(path.join(publicDir, name));
    console.log(`IndexNow: removed stale public/${name}`);
  }
}

const distFile = path.join(root, 'dist', `${key}.txt`);
if (fs.existsSync(path.join(root, 'dist'))) {
  fs.writeFileSync(distFile, key, 'utf8');
}

console.log(`IndexNow key file: public/${key}.txt`);