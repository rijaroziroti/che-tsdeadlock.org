import fs from 'node:fs';
import path from 'node:path';
import { loadDotEnv } from './load-dotenv.mjs';

const KEY_FILE = 'config/indexnow-key.txt';

/** INDEXNOW_KEY from env, or committed verification key for CI / lean builds. */
export function resolveIndexNowKey(cwd = process.cwd()) {
  loadDotEnv(cwd);
  const fromEnv = process.env.INDEXNOW_KEY?.trim();
  if (fromEnv) return fromEnv;

  const filePath = path.join(cwd, KEY_FILE);
  if (fs.existsSync(filePath)) {
    const fromFile = fs.readFileSync(filePath, 'utf8').trim();
    if (fromFile) return fromFile;
  }

  return '';
}