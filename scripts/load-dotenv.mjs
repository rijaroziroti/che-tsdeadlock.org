import fs from 'node:fs';
import path from 'node:path';

const PRODUCTION_ORIGIN = 'https://cheatsdeadlock.org';
const PRODUCTION_HOST = 'cheatsdeadlock.org';

/** Ensure builds default to production canonicals when `.env` is empty (local preview included). */
export function applyCanonicalDefaults() {
  if (!process.env.SITE_ORIGIN?.trim()) process.env.SITE_ORIGIN = PRODUCTION_ORIGIN;
  if (!process.env.SITEMAP_ORIGIN?.trim()) process.env.SITEMAP_ORIGIN = PRODUCTION_ORIGIN;
  if (!process.env.INDEXNOW_HOST?.trim()) process.env.INDEXNOW_HOST = PRODUCTION_HOST;
}

function applyEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    /** Cloudflare Build / CI vars always win — never overwrite existing keys. */
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

/** Minimal .env loader for postbuild Node scripts (no dotenv dependency). */
export function loadDotEnv(cwd = process.cwd()) {
  applyEnvFile(path.join(cwd, '.env'));
  applyEnvFile(path.join(cwd, 'config', 'seo.local.env'));
  applyCanonicalDefaults();
}