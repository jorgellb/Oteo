/**
 * Small HTTP helpers shared by the Cloudflare Pages Functions.
 */

export const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers },
  });

export const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/**
 * True when the request comes from a page of this same site (or an origin
 * listed in ALLOWED_ORIGINS). Used to refuse cross-site form posts.
 */
export const isAllowedOrigin = (request, env) => {
  const origin = request.headers.get('Origin');
  if (!origin) return false;
  let host;
  try {
    host = new URL(origin).host;
  } catch {
    return false;
  }
  const own = new URL(request.url).host;
  const extra = (env.ALLOWED_ORIGINS || '').split(',').map((o) => o.trim()).filter(Boolean);
  return host === own || extra.includes(origin);
};

/** Trims, removes control characters (newlines kept only when allowed) and caps the length. */
export const clean = (value, max, { multiline = false } = {}) => {
  if (typeof value !== 'string') return '';
  const stripped = multiline ? value.replace(/[^\P{Cc}\n]/gu, '') : value.replace(/\p{Cc}/gu, ' ');
  return stripped.trim().slice(0, max);
};

export const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,24}$/;
export const PHONE_RE = /^[+()\d\s.-]{6,30}$/;
/** Site paths as sent by the browser (`location.pathname`). */
export const PATH_RE = /^\/[a-z0-9\-/]{0,119}$/;
