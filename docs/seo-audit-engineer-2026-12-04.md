# SEO audit (senior engineer review) — cheatsdeadlock.org

**Date:** 2026-12-04  
**Property:** https://cheatsdeadlock.org  
**Niche:** Deadlock (Valve) PC cheats — branded **Deadlock** on-site  
**Build verified:** `npm run seo:full` (109 HTML routes, 103 sitemap URLs)

---

## Remediation (2026-12-04 PM)

Applied fixes for P0–P2, T4, K4: home H1/title (no “undetected” lead), Deadlock/Steam/buy-hacks copy on home & Lite, WebSite schema + **SearchAction** (`/forum/?q=`), forum search URL sync, forum/blog title dedup (Q&A vs pillars), security-patch screenshot + ban-risk bypass/VAC clarity, deadlock loader blog SEO, alt-text cleanup, status keyword focus trim, `seo:lighthouse` optional script, P0 env example labels.

Re-verify: `npm run seo:full` → 0 broken links/assets.

---

## Executive summary

The site is **technically deploy-ready**: canonicals, sitemap alignment, broken-link checks, meta limits, JSON-LD on money pages, edge redirects, and `/go/` noindex are in good shape after recent fixes.

The main SEO risks are **not bugs** — they are **positioning, trust, and index bloat**:

1. **Home H1 leads with “Undetected”** while FAQ/status copy correctly disclaim permanent safety — SERP CTR may attract wrong intent and hurt trust when users compare to honest competitors.
2. **“Deadlock” + “2026” in titles** without **Deadlock (2025)** in the title/H1 on `/` can confuse Google and users with Valve’s other shooters titles (higher bounce, lower relevance).
3. **62 forum URLs** in the sitemap add thin, overlapping Q&A that **cannibalizes** blog pillars (58 forum↔blog title-token pairs).
4. **Discovery layer is incomplete** — GSC/Bing verification and post-deploy IndexNow are not configured in this environment.
5. **Competitor coverage gaps** on high-intent queries (`Steam multihack`, `buy deadlock hacks`, `screenshot spoof deadlock`) — keywords are partly in config but not always reflected in visible title/H1/body on the owning URL.

**Overall grade (opinion):** Technical **A-** · On-page **B** · Content/duplication **C+** · Competitive **B-** · Off-page **not audited** (needs GSC/backlinks).

---

## 1. Technical SEO

| Area | Status | Notes |
|------|--------|--------|
| HTTPS + apex canonical | ✅ | 109/109 `https://cheatsdeadlock.org` |
| www → apex 301 | ✅ | Edge worker + headers |
| HTTP → HTTPS | ✅ | |
| HSTS | ✅ | |
| Trailing slashes | ✅ | Consistent with Astro routes |
| Legacy 301s | ✅ | `scripts/redirects.mjs` (cheats hub, elite→pro, features pillar) |
| XML sitemap | ✅ | 103 URLs; excludes `/go/*`, `/404` |
| robots.txt | ✅ | `Disallow: /go/`, AI bots mirrored, sitemap line |
| llms.txt | ✅ | Deadlock 2025 disambiguation; cite list |
| Broken internal links (dist) | ✅ | 0 (`seo:audit`, `seo:dist`) |
| Broken assets href/src/srcset | ✅ | 0 |
| Mixed content | ✅ | 0 |
| `/go/*` noindex | ✅ | 6 checkout gateways |
| RSS + humans.txt | ✅ | |
| IndexNow key file | ✅ | Public; **submit needs live deploy + tokens** |
| JSON-LD | ✅ | 108/109 (404 excluded by design) |
| Product Offer prices | ✅ | 6/6 slugs |
| External checkout URLs | ✅ | 6/6 HTTP 200 |

### Technical issues

| ID | Sev | Issue | Impact | Recommendation |
|----|-----|--------|--------|----------------|
| T1 | **P0** | `PUBLIC_GOOGLE_SITE_VERIFICATION` / `PUBLIC_BING_SITE_VERIFICATION` not set locally | No GSC/Bing data, no sitemap ping via tooling | Set in Cloudflare Build; run `npm run seo:postdeploy` after launch |
| T2 | **P1** | `PUBLIC_GA_MEASUREMENT_ID` unset | No on-site behavior / landing-page quality signals in GA4 | Set if you use GA4 for CRO (optional for ranking) |
| T3 | **P2** | No automated **Lighthouse / CWV** gate in CI | Regressions on LCP (hero carousel) or CLS won’t be caught pre-deploy | Add optional `lhci` or PageSpeed check on `/` + product hub |
| T4 | **P2** | `WebSite` schema has **no `SearchAction`** | Missed minor rich-result eligibility for sitelinks search box | Low priority for this site type; skip unless you add real site search |
| T5 | **P3** | `verify-edge-seo` label `wwwToHunger301` | Cosmetic; behavior targets `.org` | Rename when convenient |

---

## 2. On-page SEO

| Area | Status | Notes |
|------|--------|--------|
| Unique `<title>` per route | ✅ | 109 routes; duplicate-title guard in `validate-page-seo` |
| Meta description ≤150 | ✅ | 0 violations |
| Title ≤60 | ✅ | 0 violations |
| H1 present (config) | ✅ | `pageSeo*.ts` |
| OG/Twitter tags | ✅ | `BaseLayout.astro` |
| hreflang | ⚠️ | `en-US` + `x-default` only — correct for single-locale |
| `<meta name="keywords">` | ✅ | **Not rendered** — no tag spam |
| Keyword list in HTML | ✅ | `SITE_SEO_KEYWORDS` is config-only |

### On-page issues

| ID | Sev | Issue | Evidence | Recommendation |
|----|-----|--------|----------|----------------|
| O1 | **P0** | Home **H1** = “Deadlock Cheats: **Undetected** ESP…” | `src/config/homeCopy.ts` | Reword H1 to lead with **Deadlock PC** + status-aware language; keep “undetected” for `/status/` with disclaimer only |
| O2 | **P1** | Home **title** “Buy Deadlock Cheats **2026**” — no “Deadlock” in title/H1 | `pageSeo.ts` + home H1 | Add “Deadlock” or “Deadlock 4” once in title *or* H1; keep Deadlock as secondary brand |
| O3 | **P1** | JSON-LD `WebSite` description says “Deadlock cheats” without year/game disambiguation | `schema.ts` | Align with organization `knowsAbout` + “Deadlock (2025)” phrase |
| O4 | **P2** | P1 keywords in matrix missing from **visible** title/H1 on owner URL | `docs/keyword-matrix.csv` e.g. `steam deadlock cheats`, `buy deadlock hacks` on `/` | One natural mention in hero subtitle or first FAQ block — not lists |
| O5 | **P2** | Image `alt` still uses “undetected” on hero slides | `config/media.ts`, `productGallery.ts` | Use feature language (ESP, external loader) per `content-voice.md` |
| O6 | **P3** | `getMetaKeywordsForPath()` not wired to `BaseLayout` | `seoKeywords.ts` | OK to leave unwired; rankings follow title/desc/H1/body |

---

## 3. Content quality & duplicate content

| Area | Status |
|------|--------|
| Blog pillars differentiated | ✅ ESP vs pickup guides split |
| Single features pillar | ✅ `/blog/deadlock-cheats-features/` |
| Forum → blog links | ✅ Pattern in forum cards |
| EAC/loot survival copy | ✅ Largely removed |
| Cannibalization | ⚠️ **58** forum↔blog title token overlaps |

### Content issues

| ID | Sev | Issue | Impact | Recommendation |
|----|-----|--------|--------|----------------|
| C1 | **P1** | **62 forum threads** indexed with short bodies | Crawl budget dilution; thin-content filter risk | GSC: watch “Crawled – currently not indexed”. Noindex threads with 0 impressions after 90d |
| C2 | **P1** | Forum vs blog **same intent** (loader, aim smoothing, stream-proof, presets) | Shared SERP snippets | Keep forum titles question-shaped; blog titles outcome-shaped; avoid copy-paste intros |
| C3 | **P2** | Config includes **bypass** phrases (`vac bypass deadlock`, `anti-cheat bypass`) | YMYL trust if body overclaims | Only on ban-risk content with “we do not sell bypass” framing — audit live copy quarterly |
| C4 | **P2** | `/forum/` index + 62 threads vs **24** blog posts | Blog is under-weighted for depth | Internal link from hub → top 5 pillars; breadcrumb consistency |
| C5 | **P3** | Some forum slugs legacy naming (`mission-loot-filters`) | Minor relevance | Body already Deadlock-correct; optional slug redirect only if GSC shows confusion |

---

## 4. Competitor analysis (classic Deadlock + adjacent)

| Competitor | Their SERP angle | Your coverage | Gap |
|------------|------------------|---------------|-----|
| **codehook.com** | deadlock aimbot, wallhack, **chams**, Steam, VAC/PB | Lite/Pro + compare blog | **Chams** — comparison-only unless shipped; strengthen Steam in Lite copy |
| **whatwhatboy / MPGH** | deadlock cheats, cheap, PB kicks | Status + FAQ | **Price intent** on hub — OK; monitor “cheap deadlock hacks” vs cheats |
| **amibot / xAim (forums)** | Steam multihack, screenshot spoof, league/FPS AC | Partial in `seoKeywords` | **No dedicated** screenshot-spoof / multihack **landing** — blog or FAQ section |
| **kernaim / ancientick (other PC shooters)** | VAC, loot ESP, humanized aim | Feature language borrowed | **Do not** chase EAC/VAC/DMZ as primary — you correctly avoid |

### Competitor issues (opportunity)

| ID | Sev | Gap keyword / theme | Suggested owner |
|----|-----|---------------------|-----------------|
| K1 | **P1** | `Steam multihack`, `buy deadlock hacks` | `/products/deadlock-cheats/lite/` + home lede |
| K2 | **P2** | `screenshot spoof deadlock` / Steam screenshots | New FAQ block or `/blog/security-patch/` section |
| K3 | **P2** | `codehook alternative` | `/blog/compare-deadlock-cheats/` or hub compare |
| K4 | **P3** | `deadlock cheat` | `/blog/use-codes/` (inject/setup) |

---

## 5. Keyword & spam risk

| Check | Result |
|-------|--------|
| Meta keyword stuffing | None in HTML |
| Hidden text for SEO | None found in layout patterns |
| Repetitive exact-match in body | Low risk if you avoid dumping `seoKeywords.ts` into pages |
| Config keyword count | Large merged set — **internal only**; safe if unwired |

| ID | Sev | Issue | Recommendation |
|----|-----|--------|----------------|
| S1 | **P2** | Many near-duplicate intents in config (`soft aim` / `softaim`, `triggerbot` / `trigger bot`) | Fine for tracking; **one primary phrase per URL** in visible copy |
| S2 | **P2** | Status route focus includes multiple “undetected” variants | Consolidate to `deadlock cheat status` + honest disclaimer on page |

---

## 6. What’s working well (keep)

- **Deadlock-accurate** anti-cheat language (VAC + VAC) vs wrong-game EAC/VAC.
- **Technical deploy gate:** `npm run seo:full` fails on broken links/assets.
- **Money-page schema** + FAQ schema on home.
- **Checkout isolation:** `/go/` disallowed + noindex.
- **llms.txt** disambiguation for AI citations.
- **Keyword matrix + inventory** CSVs for Ahrefs/GSC mapping.

---

## 7. Recommended 30-day roadmap

| Week | Action |
|------|--------|
| 1 | Fix **O1–O2** (home H1/title + schema description). Deploy. GSC/Bing verify (**T1**). |
| 2 | `seo:postdeploy`. Map GSC queries to title tests on `/` and `/products/deadlock-cheats/lite/`. |
| 3 | Address **K1–K2** with one paragraph + internal link each (no keyword lists). |
| 4 | Export GSC → mark forum URLs for **noindex** if thin (**C1**). Re-run `seo:cannibalization`. |

---

## 8. Commands reference

```bash
npm run seo:full          # build + meta + audit + dist + external links
npm run seo:cannibalization
npm run seo:inventory     # docs/seo-inventory.csv
npm run seo:keywords      # docs/keyword-matrix.csv
npm run seo:postdeploy    # after live deploy
```

---

## Appendix: latest automated scores

| Metric | Value |
|--------|-------|
| HTML pages | 109 |
| Sitemap URLs | 103 |
| Broken internal links | 0 |
| Broken assets | 0 |
| Meta violations | 0 |
| Duplicate titles/descriptions (config) | 0 |
| Forum↔blog overlap pairs | 58 |
| External links checked | 6/6 OK |