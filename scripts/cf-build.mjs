import { spawnSync } from 'node:child_process';
import { loadDotEnv } from './load-dotenv.mjs';

loadDotEnv();

/** Cloudflare Builds: bake canonical URLs for cheatsdeadlock.org (override with SITE_ORIGIN / SITEMAP_ORIGIN in CI if needed). */
const productionOrigin = 'https://cheatsdeadlock.org';
process.env.SITE_ORIGIN ||= productionOrigin;
process.env.SITEMAP_ORIGIN ||= productionOrigin;

/** Lean build: skips full image re-encode + IndexNow (more reliable on Cloudflare Builders). */
const result = spawnSync('npm', ['run', 'build:lean'], {
  stdio: 'inherit',
  shell: true,
  env: process.env,
});

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

const integrations = spawnSync('node', ['scripts/verify-build-integrations.mjs'], {
  stdio: 'inherit',
  shell: true,
  env: process.env,
});
if (integrations.status !== 0) process.exit(integrations.status ?? 1);

spawnSync('npm', ['run', 'seo:edge'], {
  stdio: 'inherit',
  shell: true,
  env: process.env,
});

const audit = spawnSync('npm', ['run', 'seo:audit'], {
  stdio: 'inherit',
  shell: true,
  env: process.env,
});
if (audit.status !== 0) process.exit(audit.status ?? 1);

const meta = spawnSync('npm', ['run', 'seo:meta'], {
  stdio: 'inherit',
  shell: true,
  env: process.env,
});
process.exit(meta.status ?? 1);
