import type { PageSeoEntry } from './pageSeoTypes';
import { FORUM_THREAD_SEO } from './pageSeoForum';

/** Per-forum-thread SEO — hand-written in pageSeoForum.ts (validated via npm run seo:meta). */
export const FORUM_PAGE_SEO: Record<string, PageSeoEntry> = {
  ...FORUM_THREAD_SEO,
};