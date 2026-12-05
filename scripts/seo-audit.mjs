import fs from 'node:fs';
import path from 'node:path';
import { PATH_REDIRECTS } from './redirects.mjs';
import { loadDotEnv } from './load-dotenv.mjs';
import { edgeSeoChecks } from './verify-edge-seo.mjs';

loadDotEnv();

const root = process.cwd();

/** Paths that 301 at the edge (no static HTML). */
const redirectSources = new Set();
for (const [from] of PATH_REDIRECTS) {
  redirectSources.add(from);
  redirectSources.add(from.endsWith('/') && from !== '/' ? from.slice(0, -1) : `${from}/`);
}
const dist = path.join(root, 'dist');

function walkHtml(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(p, acc);
    else if (ent.name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

function urlPathFromFile(file) {
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

function resolveInternal(href) {
  const p = href.split('#')[0].split('?')[0];
  if (!p.startsWith('/')) return null;
  const rel = p.replace(/^\//, '');
  const asFile = path.join(dist, rel);
  if (fs.existsSync(asFile) && fs.statSync(asFile).isFile()) return true;
  let pagePath = p;
  if (pagePath !== '/' && !pagePath.endsWith('/') && !/\.\w{2,5}$/i.test(pagePath)) {
    pagePath = `${pagePath}/`;
  }
  const disk = path.join(dist, pagePath.replace(/^\//, ''), 'index.html');
  const diskFlat = path.join(dist, `${rel}.html`);
  if (fs.existsSync(disk) || fs.existsSync(diskFlat)) return true;
  if (p === '/rss.xml' && fs.existsSync(path.join(dist, 'rss.xml'))) return true;
  return false;
}

function collectRootRelativeUrls(html) {
  const urls = new Set();
  for (const m of html.matchAll(/\b(?:href|src)=["'](\/[^"'#?]+)["']/g)) urls.add(m[1]);
  for (const m of html.matchAll(/\bsrcset=["']([^"']+)["']/g)) {
    for (const part of m[1].split(',')) {
      const u = part.trim().split(/\s+/)[0];
      if (u?.startsWith('/')) urls.add(u);
    }
  }
  return urls;
}

const files = walkHtml(dist);
const report = {
  pageCount: files.length,
  canonical: { ok: 0, http: [], wrongHost: [], missing: [] },
  robots: { indexable: 0, noindex: [] },
  https: { mixedContentLinks: [] },
  schema: { withJsonLd: 0, without: [] },
  links: { brokenInternal: [], brokenAssets: [] },
  sitemap: {},
};

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const page = urlPathFromFile(file);

  const can = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!can) report.canonical.missing.push(page);
  else if (can[1].startsWith('http://')) report.canonical.http.push({ page, href: can[1] });
  else if (!can[1].startsWith('https://cheatsdeadlock.org')) report.canonical.wrongHost.push({ page, href: can[1] });
  else report.canonical.ok += 1;

  if (/name="robots" content="noindex/i.test(html)) report.robots.noindex.push(page);
  else report.robots.indexable += 1;

  const ldCount = (html.match(/application\/ld\+json/g) ?? []).length;
  if (ldCount > 0) report.schema.withJsonLd += 1;
  else report.schema.without.push(page);

  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const h = m[1];
    if (h.startsWith('http://') && !h.includes('w3.org')) {
      report.https.mixedContentLinks.push({ page, href: h });
    }
    if (h.startsWith('/') && !h.startsWith('//')) {
      const bare = h.split('#')[0].split('?')[0];
      const normalized =
        bare !== '/' && !bare.endsWith('/') && !/\.\w{2,5}$/i.test(bare) ? `${bare}/` : bare;
      if (!redirectSources.has(bare) && !redirectSources.has(normalized) && !resolveInternal(h)) {
        report.links.brokenInternal.push({ page, href: h });
      }
    }
  }

  for (const u of collectRootRelativeUrls(html)) {
    const bare = u.split('#')[0].split('?')[0];
    const normalized =
      bare !== '/' && !bare.endsWith('/') && !/\.\w{2,5}$/i.test(bare) ? `${bare}/` : bare;
    if (redirectSources.has(bare) || redirectSources.has(normalized)) continue;
    if (!resolveInternal(u)) {
      report.links.brokenAssets.push({ page, href: u });
    }
  }
}

const seen = new Set();
for (const key of ['brokenInternal', 'brokenAssets']) {
  const bag = report.links[key];
  const dedupe = new Set();
  report.links[key] = bag.filter((x) => {
    const k = `${x.page}|${x.href}`;
    if (dedupe.has(k)) return false;
    dedupe.add(k);
    return true;
  });
}

const sitemapPath = path.join(root, 'public', 'sitemap-0.xml');
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  report.sitemap.urlCount = locs.length;
  report.sitemap.httpUrls = locs.filter((u) => u.startsWith('http://'));
  /** Legacy paths that must not appear in sitemap (stale multi-game template). */
  report.sitemap.redirectStubPaths = locs.filter((u) => {
    let path;
    try {
      path = new URL(u).pathname;
    } catch {
      return false;
    }
    return (
      path === '/contact/' ||
      /^\/forum\/(wild-|jungler-)/.test(path) ||
      /^\/products\/ark-/.test(path)
    );
  });
  const htmlPaths = new Set(files.map(urlPathFromFile));
  report.sitemap.inSitemapNotBuilt = locs
    .map((u) => {
      try {
        return new URL(u).pathname;
      } catch {
        return '';
      }
    })
    .filter((p) => p && !htmlPaths.has(p));
  const sitemapPathnames = new Set(
    locs.map((u) => {
      try {
        const pathname = new URL(u).pathname;
        return pathname.endsWith('/') ? pathname : `${pathname}/`;
      } catch {
        return '';
      }
    }),
  );
  report.sitemap.builtNotInSitemap = [...htmlPaths].filter((p) => {
    if (p === '/404.html' || p.startsWith('/go/')) return false;
    return !sitemapPathnames.has(p);
  });
  report.sitemap.sitemapNotBuilt = report.sitemap.inSitemapNotBuilt?.length
    ? report.sitemap.inSitemapNotBuilt
    : [];
}

const gaId = process.env.PUBLIC_GA_MEASUREMENT_ID?.trim();
report.edge = edgeSeoChecks();
report.integrations = {
  googleSiteVerification: Boolean(process.env.PUBLIC_GOOGLE_SITE_VERIFICATION?.trim()),
  bingSiteVerification: Boolean(process.env.PUBLIC_BING_SITE_VERIFICATION?.trim()),
  ga4: Boolean(gaId && /^G-[A-Z0-9]+$/i.test(gaId)),
  seoLocalEnvFile: fs.existsSync(path.join(root, 'config', 'seo.local.env')),
  sitemapSubmitUrl: 'https://cheatsdeadlock.org/sitemap-index.xml',
  indexNowKeyPublic: fs.existsSync(path.join(root, 'public', 'c4e9f21a8b3d5670fedcba9876543210.txt')),
  note: 'GSC/Bing sitemap submit and IndexNow HTTP 200 require verification tokens in config/seo.local.env (or CF Build vars) plus a live deploy.',
};

console.log(JSON.stringify(report, null, 2));

const fail =
  report.links.brokenInternal.length > 0 ||
  report.links.brokenAssets.length > 0 ||
  report.canonical.missing.length > 0 ||
  report.canonical.http.length > 0 ||
  report.canonical.wrongHost.length > 0 ||
  (report.sitemap.redirectStubPaths?.length ?? 0) > 0;

if (fail) {
  console.error('SEO audit failed — fix broken links/assets or canonical/sitemap issues above.');
  process.exit(1);
}