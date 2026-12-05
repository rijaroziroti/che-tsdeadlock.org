# Post-deploy SEO checklist (T1–T3)

1. **Local env** — `npm run seo:init-env`, then fill `config/seo.local.env`:
   - `PUBLIC_GOOGLE_SITE_VERIFICATION`
   - `PUBLIC_BING_SITE_VERIFICATION`
   - `PUBLIC_GA_MEASUREMENT_ID` (optional `G-XXXXXXXXXX`)
2. **Mirror** the same keys in **Cloudflare Build** environment variables.
3. **Build** — `npm run build:lean`
4. **Verify baked tags** — `npm run verify:integrations` (fails if vars set but missing from `dist/`)
5. **Deploy** to `cheatsdeadlock.org`
6. **Search Console** — verify domain, submit `https://cheatsdeadlock.org/sitemap-index.xml`
7. **Bing Webmaster** — verify, submit same sitemap
8. **Post-deploy** — `npm run seo:postdeploy` (smoke, IndexNow, production SEO checks)
9. **Optional** — `npm run bing:submit` after `BING_WEBMASTER_API_KEY` is set

Regression before every release:

```bash
npm run build:lean
npm run seo:audit
npm run seo:meta
npm run seo:links
```