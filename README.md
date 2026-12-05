# cheatsdeadlock.org (Deadlock Cheats)

Static marketing site for **Deadlock** PC cheats — built with [Astro](https://astro.build).

**Canonical domain:** `https://cheatsdeadlock.org`

Deadlock / Deadlock-focused site only — no other game titles in product copy.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run env:init
npm run build
```

## Course submission (≤100 MB per file)

Zip **this folder only** (`cheatsdeadlock.org`). Do **not** include sibling game folders from `Downloads/`. Exclude `node_modules/`, `dist/`, and `.git/` (recipients run `npm install` then `npm run build:lean`).

```bash
npm run submission:size
npm run verify:checkout
npm run build:lean
```