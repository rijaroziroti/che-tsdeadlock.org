import type { BlogBlock } from './types';
import { blogDepthBySlug } from './blogDepthBySlug.ts';

/** Append long-form sections before the last CTA or closing paragraph so read time matches labels. */
export function injectBlogDepth(slug: string, body: BlogBlock[]): BlogBlock[] {
  const depth = blogDepthBySlug[slug];
  if (!depth?.length) return body;

  const ctaIndex = body.findIndex((b) => b.type === 'cta');
  if (ctaIndex >= 0) {
    return [...body.slice(0, ctaIndex), ...depth, ...body.slice(ctaIndex)];
  }
  return [...body, ...depth];
}