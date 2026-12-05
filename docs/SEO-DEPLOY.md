# SEO & canonical host

## Canonical domain

Production canonical origin is **`https://cheatsdeadlock.org`** (`src/config/site.ts`, `scripts/cf-build.mjs`, sitemap finalize).

1. Add **cheatsdeadlock.org** (and `www` if used) as a **Custom Domain** on the Cloudflare Worker `cheatsdeadlock-org`. **HTTP→HTTPS** and **www→apex** **301** redirects are in `src/worker.js` (`run_worker_first = true`). Also enable zone **Always Use HTTPS** as backup.
2. When the zone is available, uncomment and set `[[routes]]` in `wrangler.toml` (see file comments).
3. Deploy once so verification tags and the IndexNow key file are live.
4. **Google Search Console** — URL prefix `https://cheatsdeadlock.org/`, verification: **HTML tag**. Copy the `content` value into `PUBLIC_GOOGLE_SITE_VERIFICATION`, rebuild, deploy, click **Verify** in GSC.
5. Submit `https://cheatsdeadlock.org/sitemap-index.xml` in GSC (also linked from `/robots.txt`).
6. **Bing Webmaster Tools** — add the same URL, verification: **HTML meta tag** (`msvalidate.01`). Copy into `PUBLIC_BING_SITE_VERIFICATION`, rebuild, deploy, verify.
7. Submit the same sitemap in Bing, then run `npm run seo:postdeploy` (IndexNow strict; HTTP 200 from Bing after the site is verified).

Step-by-step sitemap + verification: [`docs/SITEMAP-AND-VERIFICATION.md`](SITEMAP-AND-VERIFICATION.md).

Builds default `SITE_ORIGIN` and `SITEMAP_ORIGIN` to `https://cheatsdeadlock.org` via `scripts/load-dotenv.mjs` when `.env` is empty, so local and CI canonicals match production unless you override them.

`npm run build` runs `scripts/emit-redirects.mjs`, which generates **`public/_redirects`** from `PATH_REDIRECTS` in `scripts/redirects.mjs` (301 + slash variants). Legacy Astro HTML redirect stubs are not used in production—edge 301s only.

`/go/*` checkout gateways use **noindex** and are **omitted from the sitemap** (`src/config/sitemap.ts`, `robots.txt`, `_headers`).

## Cloudflare Build variables (critical)

Static Astro HTML only emits GSC/Bing verification meta tags and GA4 `gtag` when these are present **at build time**. In Cloudflare **Workers & Pages → Builds → Environment variables**, set type **Build** (not runtime-only) with the exact names:

- `PUBLIC_GOOGLE_SITE_VERIFICATION`
- `PUBLIC_BING_SITE_VERIFICATION`
- `PUBLIC_GA_MEASUREMENT_ID`

`scripts/load-dotenv.mjs` never overwrites variables already in `process.env`, so Cloudflare-injected Build vars win over an empty or partial local `.env` / `config/seo.local.env`.

After `npm run build:lean` (or CI `node scripts/cf-build.mjs`), `node scripts/verify-build-integrations.mjs` fails the build if a set variable is missing from `dist/**/*.html`. Locally: `npm run verify:integrations`.

Post-deploy smoke checks: `npm run seo:smoke` (home 200 + canonical, IndexNow key file, www → apex HTTPS when DNS resolves).

`npm run seo:production` reports missing env without failing locally; set `SEO_STRICT=1` to fail CI when integrations are unset.

## IndexNow

Set these in **Cloudflare Workers Builds → Build variables**, local `.env` (`npm run env:init`), or gitignored **`config/seo.local.env`** (copy from `config/seo.local.env.example`):

| Variable | Purpose |
|----------|---------|
| `SITE_ORIGIN` | `https://cheatsdeadlock.org` |
| `SITEMAP_ORIGIN` | `https://cheatsdeadlock.org` |
| `INDEXNOW_KEY` | 32-char hex; served at `https://cheatsdeadlock.org/<key>.txt` |
| `INDEXNOW_HOST` | `cheatsdeadlock.org` |
| `PUBLIC_GA_MEASUREMENT_ID` | GA4 `G-XXXXXXXXXX` |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | GSC HTML tag `content` value |
| `PUBLIC_BING_SITE_VERIFICATION` | Bing `msvalidate.01` content value |

`INDEXNOW_KEY` is optional; the default key lives in `config/indexnow-key.txt`. `npm run seo:env` lists missing integrations after build. `npm run build:lean` does **not** ping IndexNow (avoids Bing 403 before site verify). Use `npm run seo:postdeploy` or `npm run indexnow` after Bing verification.

`/go/*` gateways use `noindex` and are excluded from the sitemap. HSTS is set in `public/_headers`.

## Meta & structured data

- Route-focused `<meta name="keywords">` via `getMetaKeywordsForPath()`; titles, descriptions, and JSON-LD remain primary signals.
- Per-route titles/descriptions: `src/config/pageSeo.ts`, `pageSeoBlog.ts`, `forumSeo.ts`
- Organization `sameAs`: `PUBLIC_ORG_SAME_AS` or default Discord invite from `src/config/site.ts`

## Post-launch monitoring (not automatable in repo)

1. After HTML tag verify in GSC and Bing, submit `https://cheatsdeadlock.org/sitemap-index.xml` in each UI (already declared in `/robots.txt`).
2. After deploy when DNS is live, run **`npm run seo:postdeploy`** (smoke + IndexNow strict + optional Bing API). Treat HTTP **202** as success on the first IndexNow GET (key verification pending).
3. Add `BING_WEBMASTER_API_KEY` (Bing WT → Settings → API Access) and run **`npm run bing:submit`** for guaranteed HTTP 200 URL pings once the site is verified in Bing UI.
4. Legacy: `npm run indexnow` alone is non-strict during local builds; use postdeploy on production.
3. After 4+ weeks of GSC data, use `docs/keyword-p1-tracker.md` to noindex or merge forum threads with **zero impressions**—do not mass-noindex without data.
4. Backlinks and domain rating require real citations; use [/brand/](/brand/) for logos, anchor text, and pillar URLs when pitching reviews or affiliates. Track branded queries in GSC once verification is live.
