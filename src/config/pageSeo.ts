/**
 * Unique titles/descriptions per route (Deadlock–focused, no duplicate SERP copy).
 * Titles ~50–60 chars; descriptions ≤150 chars.
 */

import { BLOG_PAGE_SEO } from './pageSeoBlog';
import { FORUM_PAGE_SEO } from './forumSeo';
import { HOME_HERO_H1 } from './homeCopy';
import type { PageSeoEntry } from './pageSeoTypes';

export type { PageSeoEntry } from './pageSeoTypes';

export const CORE_PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Buy Deadlock Cheats 2026 | ESP & Aim on Steam',
    description:
      'Deadlock cheats for Steam PC: Lite wallhack ESP and radar, or Pro soft aim. Check status after patches, then buy on cheatsdeadlock.org.',
    h1: HOME_HERO_H1,
  },
  '/products/deadlock-cheats/': {
    title: 'Buy Deadlock Cheats | Compare Lite, Pro & Tools',
    description:
      'Compare cheap Deadlock cheat tiers: Lite ESP, Pro aimbot stack, plus HWID, skins, and DMA utilities. Honest pricing on one hub.',
    h1: 'Buy Deadlock cheats: Lite, Pro & utility tools',
  },
  '/products/deadlock-cheats/lite/': {
    title: 'Deadlock Wallhack ESP | Lite Radar on Steam',
    description:
      'Deadlock ESP and 2D radar on Lite: player boxes, health bars, lane-friendly filters. Awareness tier for Steam matchmaking.',
    h1: 'Deadlock wallhack & ESP: Lite tier for Steam queues',
  },
  '/products/deadlock-cheats/pro/': {
    title: 'Deadlock Aimbot & ESP | Pro Soft Aim Tools',
    description:
      'Deadlock Pro: humanized soft aim, triggerbot, and recoil help on top of Lite ESP. Built for hero fights in pub and ranked queues.',
    h1: 'Deadlock aimbot & soft aim: Pro combat tier',
  },
  '/products/deadlock-cheats/hwid-spoofer/': {
    title: 'Deadlock HWID Spoofer | After Hardware Ban',
    description:
      'New Steam accounts fail on one PC only? HWID spoofer utility with portal steps for Windows 10/11. Not for account-only bans.',
    h1: 'Deadlock HWID spoofer: hardware flag workflow',
  },
  '/products/deadlock-cheats/ugc/': {
    title: 'Deadlock Ban Appeals | UGC Workspace Tool',
    description:
      'Organize VAC or platform appeals with UGC templates and notes. Helps you file evidence; does not guarantee an unban.',
    h1: 'Deadlock UGC tool: ban appeal workspace',
  },
  '/products/deadlock-cheats/unlock-all/': {
    title: 'Deadlock Camo Tool | Unlock-All Skin Preview',
    description:
      'Preview skins and emotes on your client only. Teammates still see your real hero build. Cosmetic utility, not Lite or Pro.',
    h1: 'Deadlock skin preview: local hero cosmetics only',
  },
  '/products/deadlock-cheats/cloud-dma/': {
    title: 'Deadlock DMA Cheats | Cloud vs External Loader',
    description:
      'Compare Deadlock DMA onboarding with our external Lite/Pro loader. Second-PC radar path when you need hardware isolation.',
    h1: 'Deadlock DMA vs external loader: Cloud setup',
  },
  '/products/deadlock-cheats/utilities/': {
    title: 'Deadlock Cheat Utilities | HWID, Skins, DMA',
    description:
      'One page for HWID spoofer, UGC appeals, skin preview, and Cloud DMA. Pick the utility that matches your ban or cosmetic goal.',
    h1: 'Deadlock cheat utilities: HWID, UGC & skin tools',
  },
  '/blog/': {
    title: 'Deadlock Cheat Guides | Loader, ESP & Aim Help',
    description:
      'Deadlock PC guides: loader setup, Lite vs Pro, ESP tuning, patch-day status. Long-form posts for Steam buyers on cheatsdeadlock.org.',
    h1: 'Deadlock guide',
  },
  '/forum/': {
    title: 'Deadlock Cheats Forum | ESP & Loader Q&A',
    description:
      'Buyer Q&A on Deadlock loaders, presets, and post-patch status. Short threads; full walkthroughs live in the blog pillars.',
    h1: 'Deadlock cheats forum: loader & ESP questions',
  },
  '/reviews/': {
    title: 'Deadlock Cheats Reviews | Lite & Pro Ratings',
    description:
      'Buyer ratings for Deadlock Lite, Pro, and utilities. See how others handled setup, downtime, and support before you checkout.',
    h1: 'Deadlock reviews',
  },
  '/faq/': {
    title: 'Deadlock Cheats FAQ | VAC, Loader & Tiers',
    description:
      'VAC context, loader order, Lite vs Pro, and what unlocks after checkout. Read before you buy Deadlock cheats on Steam.',
    h1: 'Deadlock cheats FAQ: VAC risk, loader & tiers',
  },
  '/terms/': {
    title: 'Terms of Sale | Deadlock Cheats Store',
    description:
      'License terms, refund rules, personal-use limits, and ban-risk notes for purchases made on cheatsdeadlock.org.',
    h1: 'Terms of sale: Deadlock cheat licenses',
  },
  '/about/': {
    title: 'About cheatsdeadlock.org | Deadlock PC Store',
    description:
      'What we sell for Deadlock on Steam, how status updates after patches, and where support fits once your portal opens.',
    h1: 'About cheatsdeadlock.org: Deadlock cheats & status',
  },
  '/brand/': {
    title: 'Deadlock Cheats Brand Kit | Logos & Links',
    description:
      'Logos, canonical URLs, and citation rules for partners linking to cheatsdeadlock.org guides and product pages.',
    h1: 'Brand kit: link to cheatsdeadlock.org',
  },
  '/support/': {
    title: 'Deadlock Cheat Support | Loader & Portal Help',
    description:
      'Open a ticket with order ID, Windows build, and screenshots. Links to live status, setup guides, and tier pages.',
    h1: 'Deadlock support',
  },
  '/status/': {
    title: 'Deadlock Cheat Status 2026 | Lite & Pro Live',
    description:
      'Live build status for Deadlock Lite, Pro, and utilities after Valve patches. Green means we shipped; not ban-proof.',
    h1: 'Deadlock cheat status: is Lite or Pro online?',
  },
  '/privacy/': {
    title: 'Privacy Policy | cheatsdeadlock.org',
    description:
      'How cheatsdeadlock.org handles cookies, analytics, support tickets, and checkout partner data on Deadlock cheat purchases.',
    h1: 'Privacy policy: data on cheatsdeadlock.org',
  },
  '/404/': {
    title: 'Page Not Found | Deadlock Cheats',
    description:
      'That URL is missing. Go home, check Deadlock cheat status, or open support for loader and ESP help on cheatsdeadlock.org.',
    h1: 'Page not found: back to Deadlock cheats',
  },
  '/go/deadlock/': {
    title: 'Checkout Deadlock Lite or Pro | Secure Pay',
    description:
      'Partner checkout for Deadlock combat tiers. Payment unlocks the buyer portal, loader download, and setup guide on PC.',
    h1: 'Checkout: Deadlock Lite & Pro access',
  },
  '/go/skin-changer/': {
    title: 'Checkout Deadlock Skin Preview Utility',
    description:
      'Pay for the local hero cosmetic preview tool. Portal access starts after the partner confirms payment on PC.',
    h1: 'Checkout: Deadlock skin preview utility',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout Deadlock HWID Spoofer Tool',
    description:
      'Hardware-ban utility checkout for when fresh Steam accounts fail on one machine. Walkthrough ships in the portal.',
    h1: 'Checkout: Deadlock HWID spoofer',
  },
  '/go/ugc/': {
    title: 'Checkout Deadlock UGC Appeal Tool',
    description:
      'UGC workspace checkout. Templates land in the portal; outcomes still depend on VAC and platform review teams.',
    h1: 'Checkout: Deadlock UGC appeal tool',
  },
  '/go/cloud-dma/': {
    title: 'Checkout Deadlock Cloud DMA Onboarding',
    description:
      'Cloud DMA checkout, separate from Lite and Pro. Compatibility steps begin in the portal after payment clears.',
    h1: 'Checkout: Deadlock Cloud DMA onboarding',
  },
};

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  ...CORE_PAGE_SEO,
  ...BLOG_PAGE_SEO,
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  const path = normalizeSeoPath(pathname);
  return PAGE_SEO[path] ?? FORUM_PAGE_SEO[path];
}

/** Primary on-page H1 aligned with route SEO (single source of truth). */
export function getPageH1(pathname: string, fallback: string): string {
  return getPageSeoEntry(pathname)?.h1 ?? fallback;
}