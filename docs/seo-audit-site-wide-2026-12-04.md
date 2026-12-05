# Site-wide audit — 2026-12-04

**Commands:** `npm run seo:full` (build + meta + audit + dist + external links)

## Fixed in this pass

| Issue | Fix |
|-------|-----|
| Broken download on `/brand/` | `deadlock-mark.png` was pruned from `dist/images` (>80 KB). Download now points to `/brand/deadlock-mark-source.png` (not pruned). |
| False “broken” assets in `seo-audit-dist` | Resolver now treats root files (`/favicon.ico`, `/_astro/*.css`) as valid. |
| Weak deploy checks | `seo-audit.mjs` validates `src` / `srcset` assets; exits **1** on broken internal links or assets. |
| Duplicate SERP risk | `validate-page-seo.mjs` fails on duplicate titles or descriptions across routes. |
| Prune script | Whitelists brand PNGs under `images/brand/` and `deadlock-mark.png`. |

## Current results

| Check | Status |
|-------|--------|
| Built pages | 109 HTML |
| Sitemap URLs | 103 (excludes `/go/*`, `/404`) |
| Canonical | 109/109 `https://cheatsdeadlock.org` |
| Broken internal links | **0** |
| Broken static assets (href/src/srcset) | **0** |
| Meta title ≤60 / description ≤150 | **0 violations** |
| Duplicate title/description (config) | **0** |
| External checkout / Discord URLs | **6/6 HTTP 200** |
| Mixed content | **0** |
| Product JSON-LD prices | **6/6 OK** |

## Keyword spam

| Area | Finding |
|------|---------|
| `<meta name="keywords">` | **Not rendered** (no tag spam) |
| `SITE_SEO_KEYWORDS` | Internal config / inventory only — not injected into page HTML |
| Visible copy | Use one primary phrase per URL in title/H1; body follows `docs/content-voice.md` |

## Duplicate content

| Pattern | Mitigation |
|---------|------------|
| Forum vs blog | Short forum Q&A + link to pillar; unique `pageSeoForum.ts` titles |
| Cannibalization | `npm run seo:cannibalization` — token overlap expected; monitor in GSC |
| Legacy URLs | 301 map in `scripts/redirects.mjs` (e.g. `/blog/features/` → pillar) |

## Before / after deploy

1. Run **`npm run seo:full`** in CI or locally before each release.
2. Set **`PUBLIC_GOOGLE_SITE_VERIFICATION`** and **`PUBLIC_BING_SITE_VERIFICATION`** on Cloudflare Build.
3. After live deploy: **`npm run seo:postdeploy`** (smoke + IndexNow).
4. Optional: **`PUBLIC_GA_MEASUREMENT_ID`** for GA4.