/**
 * "On this page" index for phones and tablets, built at compile time.
 *
 * Page heroes leave an empty `<div data-toc-slot>` right under them. Layout
 * passes the rendered page through `withPageToc`, which lists the h2 headings
 * that follow that slot (up to the appointment form), gives each one an id
 * if it has none and fills the slot with a collapsible index. Pages with
 * fewer than four sections get no index and the slot is removed.
 * The result is plain HTML: no script and no layout shift.
 */
import type { Lang } from '../i18n/routes';

const SLOT = /<div\b[^>]*\bdata-toc-slot\b[^>]*>\s*<\/div>/;
const MIN_SECTIONS = 4;

const COPY = {
  es: { title: 'En esta página', count: (n: number) => `${n} apartados` },
  en: { title: 'On this page', count: (n: number) => `${n} sections` },
} as const;

const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/, '');

const decode = (s: string) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Visible text of a heading: hidden numerals dropped, tags turned into spaces. */
const headingText = (inner: string) =>
  decode(
    inner
      .replace(/<([a-z]+)\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/\1>/gi, '')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .replace(/\s+([?!.,:;])/g, '$1')
    .trim();

export function withPageToc(html: string, lang: Lang): string {
  const slot = SLOT.exec(html);
  if (!slot) return html;

  const start = slot.index + slot[0].length;
  const formAt = html.indexOf('id="appointment"', start);
  const mainEnd = html.indexOf('</main>', start);
  const end = [formAt, mainEnd].filter((i) => i > -1).reduce((a, b) => Math.min(a, b), html.length);

  const usedIds = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const items: { id: string; label: string }[] = [];

  const section = html.slice(start, end).replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g, (whole, attrs: string, inner: string) => {
    if (/\bdata-toc="off"/.test(attrs)) return whole;
    const label = headingText(inner);
    if (!label) return whole;
    const existing = /\sid="([^"]+)"/.exec(attrs)?.[1];
    if (existing) {
      items.push({ id: existing, label });
      return whole;
    }
    const base = slugify(label) || `section-${items.length + 1}`;
    let id = base;
    for (let n = 2; usedIds.has(id); n++) id = `${base}-${n}`;
    usedIds.add(id);
    items.push({ id, label });
    return `<h2 id="${id}"${attrs}>${inner}</h2>`;
  });

  if (items.length < MIN_SECTIONS) return html.slice(0, slot.index) + html.slice(start);

  const copy = COPY[lang];
  const list = items
    .map((it, i) => `<li><a href="#${escape(it.id)}"><span class="m-toc-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span>${escape(it.label)}</span></a></li>`)
    .join('');
  const nav =
    `<nav class="m-toc container-k" aria-label="${copy.title}"><details>` +
    `<summary><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11" /><circle cx="4.5" cy="6" r="1" /><circle cx="4.5" cy="12" r="1" /><circle cx="4.5" cy="18" r="1" /></svg>` +
    `<span class="m-toc-title">${copy.title}</span><span class="m-toc-count">${copy.count(items.length)}</span>` +
    `<svg class="m-toc-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary>` +
    `<ol>${list}</ol></details></nav>`;

  const filledSlot = slot[0].replace(/>\s*<\/div>$/, `>${nav}</div>`);
  return html.slice(0, slot.index) + filledSlot + section + html.slice(end);
}
