# Sitemap submission & search verification (cheatsdeadlock.org)

Use this guide once per environment setup, then after major SEO deploys.

## Sitemap URL (both engines)

```
https://cheatsdeadlock.org/sitemap-index.xml
```

Also declared in [`public/robots.txt`](../public/robots.txt). Child sitemaps are generated at build time (`scripts/finalize-sitemap.mjs`).

---

## 1. Local / Cloudflare env (build-time)

Verification meta tags and GA4 only appear in HTML when these are set **at build time** (Astro inlines `import.meta.env`).

1. Copy the template: `npm run seo:init-env` → creates gitignored `config/seo.local.env`.
2. Paste values (see below) into `config/seo.local.env` **and** Cloudflare **Workers & Pages → Builds → Environment variables** (type **Build**).
3. Rebuild and deploy: `npm run build:lean` (or CI build), then deploy the Worker.
4. Confirm: `npm run verify:integrations` (fails if a set env var is missing from `dist/**/*.html`).

| Variable | Where to get the value |
|----------|------------------------|
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | GSC → Add property → **URL prefix** `https://cheatsdeadlock.org/` → Verification → **HTML tag** → copy only the `content="..."` value (not the whole tag). |
| `PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster Tools → Add site → **HTML Meta Tag** → copy only the `content="..."` from `msvalidate.01`. |
| `PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 → Admin → Data streams → your web stream → **Measurement ID** (`G-XXXXXXXXXX`). |

Optional (defaults are fine for production):

- `SITE_ORIGIN` / `SITEMAP_ORIGIN` → `https://cheatsdeadlock.org`
- `INDEXNOW_HOST` → `cheatsdeadlock.org`
- `INDEXNOW_KEY` → optional; committed default in `config/indexnow-key.txt`

See also [`config/seo.local.env.example`](../config/seo.local.env.example) and [`docs/SEO-DEPLOY.md`](SEO-DEPLOY.md).

---

## 2. Manual: Google Search Console

**You must do these in the browser** (not automatable in-repo).

1. [Google Search Console](https://search.google.com/search-console) → add property **URL prefix**: `https://cheatsdeadlock.org/`.
2. Choose **HTML tag** verification (values already in site after step 1 above).
3. Deploy, then click **Verify** in GSC.
4. **Sitemaps** → submit: `https://cheatsdeadlock.org/sitemap-index.xml`.
5. Wait until status is success (fix DNS/HTTPS if “couldn’t fetch”).
6. After content changes: **URL Inspection** → request indexing on changed URLs.

Ongoing checklist: [`docs/search-console.md`](search-console.md).

---

## 3. Manual: Bing Webmaster Tools

1. [Bing Webmaster Tools](https://www.bing.com/webmasters) → **Add a site** → `https://cheatsdeadlock.org/`.
2. **HTML Meta Tag** verification → deploy with `PUBLIC_BING_SITE_VERIFICATION`, then **Verify**.
   - Alternate: verify ownership using the **IndexNow key file** at  
     `https://cheatsdeadlock.org/<key>.txt` (key in `config/indexnow-key.txt`, emitted at build).
3. **Sitemaps** → submit: `https://cheatsdeadlock.org/sitemap-index.xml`.
4. Optional: **Settings → API Access** → generate key → set `BING_WEBMASTER_API_KEY` in Cloudflare Build → `npm run bing:submit`.

---

## 4. IndexNow (403 fix)

**Symptom:** `IndexNow [Bing]: HTTP 403` with `UserForbiddedToAccessSite`.

**Cause:** Bing has not verified **cheatsdeadlock.org** for IndexNow yet. This is expected before steps 3.2–3.3 complete—not a broken key file.

**After Bing site verification:**

```bash
npm run seo:postdeploy
```

(`seo:postdeploy` runs smoke checks, IndexNow with preflight + strict mode, and optional Bing API submit.)

Local lean builds **do not** call IndexNow (avoids false 403 during CI/local). Use `npm run indexnow` or `seo:postdeploy` after production is verified.

Yandex/IndexNow.org may return **202** on the first GET while the key is accepted—that is normal.

---

## Quick command reference

| Command | When |
|---------|------|
| `npm run seo:p0` | P0 checklist when GSC/Bing/GA4 env is set |
| `npm run seo:init-env` | First-time local secrets file |
| `npm run seo:env` | Report missing integrations (non-failing) |
| `npm run verify:integrations` | After build: tags in HTML |
| `npm run seo:postdeploy` | After deploy + GSC/Bing verify |
| `npm run bing:submit` | After `BING_WEBMASTER_API_KEY` + Bing verify |