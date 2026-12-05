# Editorial voice

This file mirrors `.cursor/rules/content-voice.mdc` for humans editing copy outside Cursor.

Reference samples: [`docs/writing-samples/`](writing-samples/) (homepage, product tier, guide intro).

## Rules

- Limit em-dashes; prefer commas, periods, colons, parentheses.
- Natural tone; avoid polished-AI intros and outros (“In today’s landscape,” “dive in,” “game-changer”).
- Deadlock accuracy: Steam client, VAC context, heroes, lanes, souls/objectives, 6v6 queues.
- No invented stats, player counts, patch dates, or guarantees of permanent undetected status.
- Original explanations; keywords in context, not stuffed lists.
- Meta descriptions: **150 characters maximum** (spaces included). Meta titles: **60 characters maximum**.
- H1: lead with the page’s primary search phrase; use a colon or pipe for a short benefit line (see `splitPageHeading`).

## Checklist (from writing samples)

- [ ] First sentence states what the reader gets or what problem they have.
- [ ] Mention status or VAC honestly when selling or setup is involved (“green ≠ ban proof”).
- [ ] Name tiers (Lite / Pro) once per block, not every sentence.
- [ ] Short paragraphs (2–4 sentences). One idea per paragraph.
- [ ] CTAs point to status, products, or FAQ—not hype (“undetected forever”).
- [ ] No other game names, bomb-site/plant FPS jargon, or leftover MW4 phrasing.

High-impact files: `src/data/blog/posts.ts`, `src/data/faq.ts`, `src/i18n/en.ts`, `src/config/pageSeo.ts`, `src/config/pageSeoBlog.ts`, `src/config/pageSeoForum.ts`, `src/data/products.ts`.