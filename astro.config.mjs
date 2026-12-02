import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { rename, rm } from 'node:fs/promises';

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
    sitemap({
      // Legal pages are noindex (see src/i18n/routes.ts), so keep them out of the sitemap.
      filter: (page) =>
        !/\/(aviso-legal|politica-de-privacidad|politica-de-cookies|legal-notice|privacy-policy|cookie-policy|opinion|review|opinion\/tarjeta|review\/card)\/$/.test(
          new URL(page).pathname,
        ),
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-ES',
          en: 'en-GB',
        },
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
