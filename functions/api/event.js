/**
 * Cloudflare Pages Function — POST /api/event
 * Anonymous conversion counter: phone and email clicks, directions, form
 * submissions and review clicks, per day, page and traffic source. No cookies,
 * no identifiers, no IP stored: one counter row is incremented.
 * Sent with navigator.sendBeacon (text/plain JSON). Binding: DB (D1).
 */
import { isAllowedOrigin, PATH_RE } from '../../server/http.js';
import { recordEvent, EVENT_TYPES, SOURCES } from '../../server/db.js';

const noContent = () => new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  if (!isAllowedOrigin(request, env)) return new Response(null, { status: 403 });
  let data;
  try {
    const text = await request.text();
    if (text.length > 512) return new Response(null, { status: 413 });
    data = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400 });
  }
  const type = String(data?.type || '');
  const page = String(data?.page || '');
  const source = SOURCES.includes(data?.source) ? data.source : 'direct';
  if (!EVENT_TYPES.includes(type) || !PATH_RE.test(page)) return new Response(null, { status: 422 });

  try {
    await recordEvent(env, { day: new Date().toISOString().slice(0, 10), type, page, source });
  } catch (error) {
    console.error('event: could not record', error);
  }
  return noContent();
}
