/**
 * Repo-level checks for HTTPS/www edge behavior (no live HTTP probe).
 * Production: src/worker.js runs first (wrangler run_worker_first = true).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.cwd();

function read(rel) {
  const file = path.join(root, rel);
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
}

const worker = read('src/worker.js');
const headers = read('public/_headers');
const wrangler = read('wrangler.toml');

const workerHttpToHttps =
  /url\.protocol === 'http:'/.test(worker) && /target\.protocol = 'https:'/.test(worker);
const workerWwwToDeadlock =
  /www\.cheatsdeadlock\.org/.test(worker) && /cheatsdeadlock\.org/.test(worker) && /301/.test(worker);
const workerRunFirst = /run_worker_first\s*=\s*true/.test(wrangler);
const hstsInHeaders = /Strict-Transport-Security:\s*max-age=31536000/i.test(headers);
const hstsInWorker = /max-age=31536000/.test(worker);

export function edgeSeoChecks() {
  return {
    httpToHttps301: workerHttpToHttps && workerRunFirst,
    wwwToApex301: workerWwwToDeadlock && workerRunFirst,
    hstsHeadersFile: hstsInHeaders,
    hstsWorker: hstsInWorker,
    workerRunFirst,
    detail: workerRunFirst
      ? 'Edge: Worker intercepts requests before static assets (run_worker_first).'
      : 'Edge: Worker must run first or www/HTTP redirects will not apply.',
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  console.log(JSON.stringify(edgeSeoChecks(), null, 2));
}