/**
 * Cloudflare Pages Function — POST /api/send-email
 * Receives the appointment form and the contact page's message form.
 *
 * 1. Refuses cross-site posts, honeypot hits and (when Turnstile is set up) bots.
 * 2. Stores the request in D1 (binding DB) first, so it is never lost.
 * 3. Emails it to the clinic through Resend.
 * 4. Optionally (AUTO_REPLY=on) sends the patient a fixed-text acknowledgement:
 *    only when Turnstile verified the request, the request is stored in D1 and
 *    it is the first one from that address in 24 h (so the form cannot be used
 *    to send emails to third parties).
 *
 * Environment (Cloudflare Pages → Settings → Variables and Secrets):
 *   RESEND_API_KEY        secret · Resend API key
 *   RECIPIENT_EMAILS      inboxes for the requests, comma-separated
 *   MAIL_FROM             sender on a domain verified in Resend
 *   TURNSTILE_SECRET_KEY  secret · Turnstile secret key (site key: PUBLIC_TURNSTILE_SITE_KEY at build time)
 *   AUTO_REPLY            "on" to enable the acknowledgement email (off by default)
 *   ALLOWED_ORIGINS       optional extra origins allowed to post
 * Binding: DB (D1 database, see migrations/).
 */
import { json, isAllowedOrigin, EMAIL_RE } from '../../server/http.js';
import { parseLead, isHoneypotHit } from '../../server/lead.js';
import { verifyTurnstile } from '../../server/turnstile.js';
import { saveLead, markEmailSent, recentLeadsFrom } from '../../server/db.js';
import { clinicEmail, patientAcknowledgement, sendWithResend } from '../../server/emails.js';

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

  // Pretend success to bots so they do not retry.
  if (isHoneypotHit(data)) return json({ ok: true });

  const challenge = await verifyTurnstile(data['cf-turnstile-response'], request, env);
  if (!challenge.ok) return json({ error: 'challenge' }, 403);

  const lead = parseLead(data);
  if (!lead) return json({ error: 'invalid' }, 422);

  let leadId = null;
  try {
    leadId = await saveLead(env, lead);
  } catch (error) {
    console.error('send-email: could not store the lead', error);
  }

  const recipients = (env.RECIPIENT_EMAILS || '').split(',').map((r) => r.trim()).filter((r) => EMAIL_RE.test(r));
  const canEmail = Boolean(env.RESEND_API_KEY) && recipients.length > 0;

  let emailed = false;
  if (canEmail) {
    try {
      emailed = await sendWithResend(env, { to: recipients, replyTo: lead.email, ...clinicEmail(lead, { leadId }) });
      if (emailed && leadId) await markEmailSent(env, leadId);
    } catch (error) {
      console.error('send-email: clinic email failed', error);
    }
    if (challenge.verified && env.AUTO_REPLY === 'on' && leadId) {
      try {
        if ((await recentLeadsFrom(env, lead.email)) <= 1) {
          await sendWithResend(env, { to: [lead.email], replyTo: recipients[0], ...patientAcknowledgement(lead) });
        }
      } catch (error) {
        console.error('send-email: acknowledgement failed', error);
      }
    }
  }

  if (!leadId && !emailed) {
    if (!canEmail) console.error('send-email: no D1 binding and no Resend configuration');
    return json({ error: canEmail ? 'send_failed' : 'not_configured' }, canEmail ? 502 : 503);
  }
  return json({ ok: true });
}
