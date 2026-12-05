# Course / upload submission (≤100 MB)

This repo is **Deadlock (2025) Deadlock cheats only** — `cheatsdeadlock.org`.

## Zip what to submit

1. Zip **`che-tsdeadlock.org-main`** (this folder — Astro site for cheatsdeadlock.org).
2. **Exclude** (already in `.gitignore`):
   - `node_modules/`
   - `dist/`
   - `.git/`
   - `.cursor/`
   - `.wrangler/`
   - `config/seo.local.env`
3. **Do not** copy other-game template folders into this zip (see `.gitignore`).

## Verify before upload

```bash
npm ci
npm run submission:size   # total + no file > 100 MB
npm run seo:full          # build + SEO + link checks
```

## After unpack

```bash
npm ci
npm run build:lean
npm run preview
```

Set `PUBLIC_*_SITE_VERIFICATION` in `config/seo.local.env` for production SEO (optional for local grading).