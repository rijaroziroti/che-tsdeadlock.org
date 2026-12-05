# P1 keyword gaps — validation tracker (global English)

Deadlock PC primary intent (VAC + VAC). “Deadlock cheats” on-site means **Deadlock (2025)**, not Valve’s other PC shooters / proprietary anti-cheat titles.

Use after `cheatsdeadlock.org` is live in Google Search Console and Bing Webmaster.

## P1 terms (on-site targets)

| Keyword / phrase | Target URL | SEO updated | GSC impressions (week 4) | Notes |
|------------------|------------|-------------|--------------------------|-------|
| Steam cheats | `/products/deadlock-cheats/lite/` | yes | | Deadlockx community servers |
| deadlock ranked esp | `/blog/deadlock-esp-explained/` | yes | | Competitive / ranked angle |
| VAC deadlock cheats | `/status/` | yes | | Honest PB status, not “undetected forever” |
| vac deadlock | `/faq/` | yes | | Steam VAC scope |
| steam deadlock cheats | `/` | yes | | Brand + home FAQ |
| deadlock 2d radar | `/products/deadlock-cheats/lite/` | yes | | Lite tier |
| deadlock triggerbot settings | `/blog/script/` | yes | | Pro module |
| deadlock dma vs external | `/products/deadlock-cheats/cloud-dma/` | yes | | Separate checkout |
| cheap deadlock cheats | `/products/deadlock-cheats/` | yes | | Honest pricing copy |

## Directional demand (not volume data)

Validate volume in Semrush/Ahrefs (US + UK + CA, English). This repo does not store paid volume numbers.

## How to validate volume (manual)

1. Semrush or Ahrefs: export volume + KD for P1 table + `docs/keyword-matrix.csv`.
2. GSC: Performance → Queries — filter `/products/`, `/blog/`, `/status/`.
3. Low CTR + impressions → tweak title/description in `pageSeo*.ts` (≤60 / ≤150 chars).
4. `npm run seo:inventory` → `docs/seo-inventory.csv`.

## P2 (next pass)

- aimbot vs esp vs wallhack (`/faq/`)
- deadlock wallhack chams (comparison-only if not a shipped module)
- deadlock cheats / deadlock steam pc cheats

## P3 (avoid as primary)

- undetected forever / ban-proof guarantees
- eac bypass deadlock (wrong AC for classic Deadlock)
- kd boost / guaranteed rank

## Machine-readable lists

- [`scripts/keyword-p1-gaps.json`](../scripts/keyword-p1-gaps.json)
- [`docs/keyword-matrix.csv`](keyword-matrix.csv) — `node scripts/export-keyword-matrix.mjs`