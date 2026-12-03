import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { rename, rm } from 'node:fs/promises';
import contentLastmod, { lastmodFor } from './scripts/content-lastmod.mjs';
import { ROUTES, NOINDEX_ROUTES, LANGS, routeKeyFromPath, absoluteUrl } from './src/i18n/routes.ts';

// Cloudflare Pages serves the nearest `404.html` with a 404 status, so each
// language folder needs its own file (Astro emits them as /xx/404/index.html).
const localizedNotFound = () => ({
  name: 'localized-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      for (const lang of ['en']) {
        await rename(new URL(`${lang}/404/index.html`, dir), new URL(`${lang}/404.html`, dir));
        await rm(new URL(`${lang}/404/`, dir), { recursive: true });
      }
    },
  },
});

// Fully static site. The only dynamic part, the form email endpoint, is a
// Cloudflare Pages Function in /functions/api/send-email.js.
export default defineConfig({
  site: 'https://www.oteodental.com',
  // Every URL ends in a slash (canonicals, sitemap, internal links); Cloudflare
  // Pages redirects the slashless form with a single 308.
  trailingSlash: 'always',
  integrations: [
    // Before the sitemap: it works out each page's last real content change.
    contentLastmod(),
    sitemap({
      // Out of the sitemap: every page that is noindex (legal pages, review
      // shortcuts, guide drafts…), the same list Layout uses for the robots meta.
      // The localized 404 (/en/404/) is renamed to /en/404.html after the build.
      filter: (page) => {
        const { pathname } = new URL(page);
        const key = routeKeyFromPath(pathname);
        return !/\/404\/$/.test(pathname) && !(key && NOINDEX_ROUTES.includes(key));
      },
      // hreflang for every page with both languages (same codes as the
      // <link rel="alternate"> tags in Layout) and the real last-modified date.
      serialize: (item) => {
        const key = routeKeyFromPath(new URL(item.url).pathname);
        const links = key
          ? [
              ...LANGS.map((lang) => ({ lang, url: absoluteUrl(ROUTES[key][lang]) })),
              { lang: 'x-default', url: absoluteUrl(ROUTES[key].es) },
            ]
          : undefined;
        const lastmod = lastmodFor(item.url);
        return { ...item, ...(links ? { links } : {}), ...(lastmod ? { lastmod } : {}) };
      },
    }),
    localizedNotFound(),
  ],

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  // The shared stylesheet stays a separate, long-cached file (measured faster
  // than inlining it in every page); tiny per-page styles are inlined.
  build: {
    inlineStylesheets: 'auto',
  },

  vite: {
    plugins: [tailwindcss()],
    // Small per-page CSS chunks (< 10 KB) are inlined (`inlineStylesheets: 'auto'`
    // uses this limit), so each page has a single render-blocking stylesheet: the
    // shared, long-cached one.
    build: { assetsInlineLimit: 10240 },
  },
});
