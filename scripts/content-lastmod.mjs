/**
 * Real "last modified" dates for the sitemap, based on each page's content.
 *
 * After the build, the visible text of every page's <main> is hashed and
 * compared with src/data/lastmod.json (pathname → { hash, date }). When the
 * text changed, the page gets today's date (Madrid time); otherwise it keeps
 * the date of its last real change. Styling or markup changes that do not
 * touch the text do not move the date, which is what search engines expect.
 *
 * Local builds update lastmod.json (commit it with your content changes).
 * On Cloudflare Pages (CF_PAGES) or any CI the file is only read, never written.
 *
 * Must run before @astrojs/sitemap: list it first in `integrations`, then read
 * the dates with `lastmodFor(url)` in the sitemap's `serialize`.
 */
import { createHash } from 'node:crypto';
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const MANIFEST = fileURLToPath(new URL('../src/data/lastmod.json', import.meta.url));
const dates = new Map();

const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());

/** Visible text of <main>: what a reader would see change. */
const mainText = (html) => {
  const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? '';
  return main
    .replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

const walk = async (dir, out = []) => {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '_astro') await walk(full, out);
    } else if (entry.name === 'index.html' && !/[\\/]404[\\/]/.test(full)) out.push(full);
  }
  return out;
};

export const lastmodFor = (url) => dates.get(new URL(url).pathname);

export default function contentLastmod() {
  return {
    name: 'content-lastmod',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const readOnly = Boolean(process.env.CF_PAGES || process.env.CI);
        let manifest = {};
        try {
          manifest = JSON.parse(await readFile(MANIFEST, 'utf8'));
        } catch {
          manifest = {};
        }

        const next = {};
        let changed = 0;
        for (const file of await walk(root)) {
          const pathname = `/${path.relative(root, path.dirname(file)).split(path.sep).join('/')}/`.replace(/^\/\/$/, '/');
          const hash = createHash('sha256').update(mainText(await readFile(file, 'utf8'))).digest('hex').slice(0, 16);
          const known = manifest[pathname];
          const date = known && known.hash === hash ? known.date : today();
          if (!known || known.hash !== hash) changed++;
          next[pathname] = { hash, date };
          dates.set(pathname, date);
        }

        if (readOnly) {
          if (changed) logger.warn(`${changed} page(s) changed since src/data/lastmod.json was updated: run the build locally and commit it.`);
          return;
        }
        const sorted = Object.fromEntries(Object.entries(next).sort(([a], [b]) => a.localeCompare(b)));
        const json = `${JSON.stringify(sorted, null, 2)}\n`;
        if (json !== JSON.stringify(manifest, null, 2) + '\n') {
          await writeFile(MANIFEST, json);
          logger.info(`lastmod.json: ${changed} page(s) with new content.`);
        }
      },
    },
  };
}
