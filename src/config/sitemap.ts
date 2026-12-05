import type { SitemapItem } from '@astrojs/sitemap';

type SitemapChangefreq = NonNullable<SitemapItem['changefreq']>;
import { blogPosts } from '../data/blog';
import { forumPosts } from '../data/forum';
import { STATUS_LAST_REVIEWED } from '../data/statusModules';
import { parseBlogDate } from '../utils/schema';

const buildDate = new Date().toISOString().slice(0, 10);

const latestBlogLastmod = [...blogPosts.map((p) => parseBlogDate(p.date))].sort().at(-1) ?? buildDate;

const blogLastmod = new Map(
  blogPosts.map((post) => [`/blog/${post.slug}/`, parseBlogDate(post.date)] as const),
);

const forumLastmod = new Map(
  forumPosts.map((post) => {
    const sourceSlug = post.sourcePath?.split('/').filter(Boolean).at(-1);
    const sourceArticle = sourceSlug ? blogPosts.find((item) => item.slug === sourceSlug) : undefined;
    const lastmod = sourceArticle ? parseBlogDate(sourceArticle.date) : buildDate;
    return [`/forum/${post.slug}/`, lastmod] as const;
  }),
);

function pathnameFromUrl(url: string): string {
  const path = new URL(url).pathname;
  return path.endsWith('/') ? path : `${path}/`;
}

function forumSlugFromPath(path: string): string | undefined {
  if (!path.startsWith('/forum/') || path === '/forum/') return undefined;
  return path.slice('/forum/'.length).replace(/\/$/, '');
}

/** Index all built forum threads that exist in `forumPosts`. */
function shouldIncludeForumThreadInSitemap(slug: string): boolean {
  return forumPosts.some((p) => p.slug === slug);
}

export function sitemapSerialize(item: SitemapItem): SitemapItem | undefined {
  const path = pathnameFromUrl(item.url);

  if (path.includes('/404') || path === '/rss.xml' || path.startsWith('/go/')) {
    return undefined;
  }

  const canonical = new URL(item.url);
  if (canonical.pathname !== '/' && !canonical.pathname.endsWith('/')) {
    canonical.pathname = `${canonical.pathname}/`;
  }
  item.url = canonical.href;

  if (path === '/') {
    item.priority = 1;
    item.changefreq = 'weekly' as SitemapChangefreq;
    item.lastmod = latestBlogLastmod;
    return item;
  }

  item.lastmod = buildDate;

  if (path === '/blog/') {
    item.priority = 0.9;
    item.changefreq = 'weekly' as SitemapChangefreq;
    return item;
  }

  if (path === '/forum/') {
    item.priority = 0.8;
    item.changefreq = 'weekly' as SitemapChangefreq;
    const forumDates = [...forumLastmod.values()].filter(Boolean).sort();
    if (forumDates.length > 0) {
      item.lastmod = forumDates.at(-1) ?? buildDate;
    }
    return item;
  }

  if (path.startsWith('/forum/')) {
    return undefined;
  }

  if (path.startsWith('/blog/')) {
    item.priority = 0.7;
    item.changefreq = 'monthly' as SitemapChangefreq;
    item.lastmod = blogLastmod.get(path as `/blog/${string}/`) ?? buildDate;
    return item;
  }

  if (path.startsWith('/products/')) {
    item.priority = 0.8;
    item.changefreq = 'weekly' as SitemapChangefreq;
    return item;
  }

  if (path === '/status/') {
    item.priority = 0.88;
    item.changefreq = 'daily' as SitemapChangefreq;
    item.lastmod = STATUS_LAST_REVIEWED;
    return item;
  }

  if (
    path === '/about/' ||
    path === '/support/' ||
    path === '/privacy/' ||
    path === '/terms/' ||
    path === '/faq/'
  ) {
    item.priority = 0.5;
    item.changefreq = 'yearly' as SitemapChangefreq;
    return item;
  }

  if (path === '/reviews/') {
    item.priority = 0.65;
    item.changefreq = 'monthly' as SitemapChangefreq;
    return item;
  }

  item.priority = 0.6;
  item.changefreq = 'monthly' as SitemapChangefreq;
  return item;
}
