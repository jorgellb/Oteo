/**
 * Validation of the two forms that post to /api/send-email:
 *   - appointment form (reason + preferred time),
 *   - contact page message form (`formType: 'message'`, message required).
 * Returns a normalised lead or null when the input is not acceptable.
 */
import { clean, EMAIL_RE, PHONE_RE, PATH_RE } from './http.js';

export const LIMITS = { name: 120, email: 160, phone: 30, reason: 120, time: 20, message: 1500, page: 120 };

export const TIMES = {
  morning: { es: 'Por las mañanas', en: 'Mornings' },
  afternoon: { es: 'Por las tardes', en: 'Afternoons' },
  urgent: { es: 'URGENTE — necesita que le atiendan cuanto antes', en: 'URGENT — needs to be seen as soon as possible' },
};

/** Bots fill the hidden `website` field; real visitors never see it. */
export const isHoneypotHit = (data) => typeof data?.website === 'string' && data.website.trim() !== '';

export const parseLead = (data) => {
  if (!data || typeof data !== 'object') return null;
  const kind = data.formType === 'message' ? 'message' : 'appointment';
  const lead = {
    kind,
    lang: data.lang === 'en' ? 'en' : 'es',
    name: clean(data.name, LIMITS.name),
    email: clean(data.email, LIMITS.email),
    phone: clean(data.phone, LIMITS.phone),
    reason: kind === 'appointment' ? clean(data.reason, LIMITS.reason) : '',
    time: kind === 'appointment' ? clean(data.time, LIMITS.time) : '',
    message: clean(data.message, LIMITS.message, { multiline: true }),
    page: PATH_RE.test(String(data.page || '')) ? String(data.page) : '',
  };
  const common = lead.name && EMAIL_RE.test(lead.email) && PHONE_RE.test(lead.phone) && data.consent === 'on';
  const specific = kind === 'message' ? lead.message.length > 0 : Boolean(lead.reason) && lead.time in TIMES;
  return common && specific ? lead : null;
};
