/**
 * Cloudflare Turnstile server-side check (anti-bot for the forms).
 * When TURNSTILE_SECRET_KEY is not configured the check is skipped and
 * `verified` is false, so callers can keep riskier features (the automatic
 * reply to the patient) switched off.
 */
const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/** Actions set by the site's forms (Layout.astro renders the widget with `action: form.id`). */
export const TURNSTILE_ACTIONS = ['contactForm', 'simpleContactForm'];

export const verifyTurnstile = async (token, request, env) => {
  if (!env.TURNSTILE_SECRET_KEY) return { enabled: false, ok: true, verified: false };
  if (typeof token !== 'string' || token.length === 0 || token.length > 2048) return { enabled: true, ok: false, verified: false };
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET_KEY);
  body.append('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch(SITEVERIFY, { method: 'POST', body });
    const outcome = await res.json();
    // The token must have been issued for this site and for one of our forms.
    const host = new URL(request.url).hostname;
    const ok = Boolean(outcome?.success) && outcome.hostname === host && TURNSTILE_ACTIONS.includes(outcome.action);
    return { enabled: true, ok, verified: ok };
  } catch (error) {
    console.error('turnstile: siteverify failed', error);
    return { enabled: true, ok: false, verified: false };
  }
};
