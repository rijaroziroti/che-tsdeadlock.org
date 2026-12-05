/**
 * Run after production deploy (live DNS): smoke → IndexNow (strict) → optional Bing API.
 */
import { spawnSync } from 'node:child_process';

process.env.INDEXNOW_STRICT = '1';
process.env.INDEXNOW_PREFLIGHT = '1';
process.env.BING_SUBMIT_STRICT = '0';

const steps = [
  ['smoke-production.mjs', []],
  ['indexnow.mjs', []],
  ['bing-webmaster-submit.mjs', []],
];

for (const [script, extraArgs] of steps) {
  const result = spawnSync('node', [`scripts/${script}`, ...extraArgs], {
    stdio: 'inherit',
    shell: false,
    env: process.env,
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log('seo-postdeploy: complete');