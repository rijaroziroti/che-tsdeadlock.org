import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';
import { loadDotEnv } from './scripts/load-dotenv.mjs';

loadDotEnv();

const siteOrigin = (process.env.SITE_ORIGIN || 'https://cheatsdeadlock.org').replace(/\/$/, '');

export default defineConfig({
  site: siteOrigin,
  server: {
    /** `true` binds LAN + fixes Windows browsers that resolve localhost to ::1 while 0.0.0.0 is IPv4-only. */
    host: true,
    port: 4321,
    strictPort: true,
  },
  trailingSlash: 'always',
  /** Legacy URLs → 301 via public/_redirects (scripts/emit-redirects.mjs + PATH_REDIRECTS). */
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/go/'),
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true,
      minify: 'esbuild',
      target: 'es2022',
      cssCodeSplit: true,
      modulePreload: { polyfill: false },
      rollupOptions: {
        output: {
          manualChunks: undefined,
        },
      },
    },
  },
  build: {
    inlineStylesheets: 'auto',
    assets: '_astro',
  },
});
