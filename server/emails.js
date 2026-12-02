/**
 * Emails sent through Resend: the request for the clinic and the automatic
 * acknowledgement for the patient. The acknowledgement never repeats the
 * reason or the message (they may contain health data and the address has
 * not been verified).
 */
import { escapeHtml } from './http.js';
import { TIMES } from './lead.js';

const CLINIC = {
  phone: '916 11 09 14',
  phoneHref: 'tel:+34916110914',
  address: 'Calle Betanzos 6, Local A · 28925 Alcorcón, Madrid',
  hours: { es: 'De lunes a jueves de 10:00 a 20:30 y los viernes de 10:00 a 18:30', en: 'Monday to Thursday 10:00–20:30 and Friday 10:00–18:30' },
};

const frame = (inner) => `
  <div style="font-family:Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;padding:40px;border:1px solid #e3d8cb;border-radius:18px;color:#1d2125;line-height:1.6;">
    ${inner}
  </div>`;

export const clinicEmail = (lead, { leadId } = {}) => {
  const isMessage = lead.kind === 'message';
  const urgent = lead.time === 'urgent';
  const kind = isMessage ? 'Consulta web' : 'Solicitud de cita web';
  const subject = `${urgent ? '[URGENTE] ' : ''}${kind}: ${lead.name}`.replace(/\p{Cc}/gu, ' ').slice(0, 160);
  const row = (label, value) => `<p style="margin:0 0 12px 0;"><strong>${label}:</strong> ${escapeHtml(value)}</p>`;
  const html = frame(`
    <h2 style="color:#7a5b43;margin:0 0 24px;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;font-size:20px;">
      ${isMessage ? 'Consulta' : urgent ? 'Solicitud de cita · URGENTE' : 'Solicitud de cita'}
    </h2>
    <div style="background-color:#faf8f5;padding:24px;border-radius:12px;margin-bottom:24px;">
      ${row('Nombre', lead.name)}
      ${row('Email', lead.email)}
      ${row('Teléfono', lead.phone)}
      ${isMessage ? '' : row('Motivo', lead.reason)}
      ${isMessage ? '' : row('Horario', TIMES[lead.time]?.es ?? '')}
      ${row('Idioma de la web', lead.lang === 'en' ? 'Inglés' : 'Español')}
      ${lead.page ? row('Página', lead.page) : ''}
    </div>
    <div style="border-left:4px solid #88664e;padding-left:20px;color:#475569;margin-bottom:24px;white-space:pre-line;">
      ${escapeHtml(lead.message || 'Sin mensaje')}
    </div>
    <div style="border-top:1px solid #e3d8cb;padding-top:24px;font-size:12px;color:#94a3b8;text-align:center;">
      Enviado desde oteodental.com${leadId ? ` · solicitud nº ${escapeHtml(leadId)} (panel /admin/)` : ''}
    </div>`);
  return { subject, html };
};

/**
 * Fixed text only: nothing typed by the visitor (not even the name) goes into
 * this email, so the form cannot be used to send arbitrary content to others.
 */
export const patientAcknowledgement = (lead) => {
  const en = lead.lang === 'en';
  const subject = en ? 'We have received your request · Oteo Dental' : 'Hemos recibido tu solicitud · Oteo Dental';
  const html = frame(
    en
      ? `
    <p style="font-size:18px;margin:0 0 16px;">Hello,</p>
    <p style="margin:0 0 16px;">Thank you for contacting <strong>Oteo Dental</strong>. We have received your request and will call you as soon as possible to arrange your visit.</p>
    <p style="margin:0 0 16px;">If it is urgent or you are in pain, please call us on <a href="${CLINIC.phoneHref}" style="color:#7a5b43;font-weight:700;">${CLINIC.phone}</a>.</p>
    <p style="margin:0 0 24px;color:#475569;">${CLINIC.hours.en}<br>${CLINIC.address}</p>
    <p style="margin:0;font-size:12px;color:#94a3b8;">If you did not send this request, you can ignore this email.</p>`
      : `
    <p style="font-size:18px;margin:0 0 16px;">Hola:</p>
    <p style="margin:0 0 16px;">Gracias por escribir a <strong>Oteo Dental</strong>. Hemos recibido tu solicitud y te llamaremos lo antes posible para darte cita.</p>
    <p style="margin:0 0 16px;">Si es urgente o tienes dolor, llámanos al <a href="${CLINIC.phoneHref}" style="color:#7a5b43;font-weight:700;">${CLINIC.phone}</a>.</p>
    <p style="margin:0 0 24px;color:#475569;">${CLINIC.hours.es}<br>${CLINIC.address}</p>
    <p style="margin:0;font-size:12px;color:#94a3b8;">Si no has enviado tú esta solicitud, puedes ignorar este correo.</p>`,
  );
  return { subject, html };
};

export const sendWithResend = async (env, { to, replyTo, subject, html }) => {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.RESEND_API_KEY}` },
    body: JSON.stringify({ from: env.MAIL_FROM || 'Oteo Dental <web@oteodental.com>', to, reply_to: replyTo, subject, html }),
  });
  if (!res.ok) console.error('resend: error', res.status, await res.text().catch(() => ''));
  return res.ok;
};
