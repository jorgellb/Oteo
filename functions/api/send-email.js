/**
 * Cloudflare Pages Function — POST /api/send-email
 * Sends the appointment form of oteodental.com through the Resend API.
 *
 * Configure in Cloudflare Pages → Settings → Variables and Secrets:
 *   RESEND_API_KEY    Resend API key (secret)
 *   RECIPIENT_EMAILS  comma-separated list of inboxes (e.g. info@oteodental.com)
 *   MAIL_FROM         sender, on a domain verified in Resend
 *                     (default: "Oteo Dental <web@oteodental.com>")
 *   ALLOWED_ORIGINS   optional, comma-separated extra origins allowed to post
 *                     (the site's own origin, including preview deployments, is always allowed)
 *
 * Abuse protection here: same-origin check, honeypot field, strict validation
 * and length caps. Add a Cloudflare rate-limiting rule on /api/send-email
 * (e.g. 5 requests / minute / IP) for per-IP throttling.
 */

const LIMITS = { name: 120, email: 160, phone: 30, reason: 120, time: 40, message: 1500, lang: 5 };
const TIMES = {
  morning: { es: 'Por las mañanas', en: 'Mornings' },
  afternoon: { es: 'Por las tardes', en: 'Afternoons' },
  urgent: { es: 'URGENTE — necesita que le atiendan cuanto antes', en: 'URGENT — needs to be seen as soon as possible' },
};
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,24}$/;
const PHONE_RE = /^[+()\d\s.-]{6,30}$/;

const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** Trims, removes control characters (keeps newlines only where allowed) and caps the length. */
const clean = (value, max, { multiline = false } = {}) => {
  if (typeof value !== 'string') return '';
  const stripped = multiline ? value.replace(/[^\P{Cc}\n]/gu, '') : value.replace(/\p{Cc}/gu, ' ');
  return stripped.trim().slice(0, max);
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const isAllowedOrigin = (request, env) => {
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

export async function onRequestPost({ request, env }) {
  if (!isAllowedOrigin(request, env)) return json({ error: 'forbidden' }, 403);
  if (!(request.headers.get('Content-Type') || '').includes('application/json')) return json({ error: 'bad_request' }, 415);

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: 'bad_request' }, 400);
  }
  if (!data || typeof data !== 'object') return json({ error: 'bad_request' }, 400);

  // Honeypot: real visitors never see this field. Pretend success to bots.
  if (typeof data.website === 'string' && data.website.trim() !== '') return json({ ok: true });

  const lang = data.lang === 'en' ? 'en' : 'es';
  const name = clean(data.name, LIMITS.name);
  const email = clean(data.email, LIMITS.email);
  const phone = clean(data.phone, LIMITS.phone);
  const reason = clean(data.reason, LIMITS.reason);
  const timeKey = clean(data.time, LIMITS.time);
  const message = clean(data.message, LIMITS.message, { multiline: true });

  // Two forms post here: the appointment form (reason + preferred time) and the
  // contact page's message form (`formType: 'message'`, message required).
  const isMessage = data.formType === 'message';
  const validCommon = name && EMAIL_RE.test(email) && PHONE_RE.test(phone) && data.consent === 'on';
  const validKind = isMessage ? message.length > 0 : reason && timeKey in TIMES;
  if (!validCommon || !validKind) return json({ error: 'invalid' }, 422);

  const resendApiKey = env.RESEND_API_KEY;
  const recipients = (env.RECIPIENT_EMAILS || '').split(',').map((r) => r.trim()).filter((r) => EMAIL_RE.test(r));
  if (!resendApiKey || recipients.length === 0) {
    console.error('send-email: missing RESEND_API_KEY or RECIPIENT_EMAILS');
    return json({ error: 'not_configured' }, 503);
  }

  const time = isMessage ? '' : TIMES[timeKey].es;
  const urgent = timeKey === 'urgent';
  const kind = isMessage ? 'Consulta web' : 'Solicitud de cita web';
  // Header-safe subject: no control characters, bounded length.
  const subject = `${urgent ? '[URGENTE] ' : ''}${kind}: ${name}`.replace(/\p{Cc}/gu, ' ').slice(0, 160);
  const row = (label, value) => `<p style="margin:0 0 12px 0;"><strong>${label}:</strong> ${escapeHtml(value)}</p>`;

  const html = `
    <div style="font-family:Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;padding:40px;border:1px solid #e3d8cb;border-radius:18px;color:#1d2125;line-height:1.6;">
      <h2 style="color:#7a5b43;margin:0 0 24px;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;font-size:20px;">
        ${isMessage ? 'Consulta' : urgent ? 'Solicitud de cita · URGENTE' : 'Solicitud de cita'}
      </h2>
      <div style="background-color:#faf8f5;padding:24px;border-radius:12px;margin-bottom:24px;">
        ${row('Nombre', name)}
        ${row('Email', email)}
        ${row('Teléfono', phone)}
        ${isMessage ? '' : row('Motivo', reason)}
        ${isMessage ? '' : row('Horario', time)}
        ${row('Idioma de la web', lang === 'en' ? 'Inglés' : 'Español')}
      </div>
      <div style="border-left:4px solid #88664e;padding-left:20px;color:#475569;margin-bottom:24px;white-space:pre-line;">
        ${escapeHtml(message || 'Sin mensaje')}
      </div>
      <div style="border-top:1px solid #e3d8cb;padding-top:24px;font-size:12px;color:#94a3b8;text-align:center;">
        Enviado desde el formulario de cita de oteodental.com
      </div>
    </div>`;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${resendApiKey}` },
      body: JSON.stringify({
        from: env.MAIL_FROM || 'Oteo Dental <web@oteodental.com>',
        to: recipients,
        reply_to: email,
        subject,
        html,
      }),
    });
    if (response.ok) return json({ ok: true });
    console.error('send-email: Resend error', response.status, await response.text().catch(() => ''));
    return json({ error: 'send_failed' }, 502);
  } catch (error) {
    console.error('send-email: unexpected error', error);
    return json({ error: 'send_failed' }, 502);
  }
}
