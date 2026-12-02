import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createD1, stubFetch, req } from './helpers.mjs';
import { onRequestPost as sendEmail } from '../functions/api/send-email.js';
import { onRequestPost as trackEvent } from '../functions/api/event.js';
import { parseLead } from '../server/lead.js';

const appointment = {
  name: 'Ana López',
  email: 'ana@example.com',
  phone: '600 000 000',
  reason: 'Tengo dolor',
  time: 'urgent',
  consent: 'on',
  message: 'Me duele <b>mucho</b>',
  lang: 'es',
  page: '/urgencias-dentales/',
};

let resend;
beforeEach(() => {
  resend = stubFetch((url) => {
    if (url.includes('turnstile')) return new Response(JSON.stringify({ success: true, hostname: 'www.oteodental.com', action: 'contactForm' }));
    return new Response('{}', { status: 200 });
  });
});

const fullEnv = (extra = {}) => ({ DB: createD1(), RESEND_API_KEY: 'k', RECIPIENT_EMAILS: 'info@oteodental.com', ...extra });
const resendCalls = () => resend.filter((c) => c.url.includes('resend')).map((c) => JSON.parse(c.init.body));

test('parseLead accepts an appointment and normalises it', () => {
  const lead = parseLead({ ...appointment, name: ' Ana\r\nBcc: x@y.z ' });
  assert.equal(lead.kind, 'appointment');
  assert.equal(lead.name, 'Ana  Bcc: x@y.z');
  assert.equal(lead.time, 'urgent');
});

test('parseLead rejects bad email, unknown time, missing consent and empty message form', () => {
  assert.equal(parseLead({ ...appointment, email: 'a@b.c, d@e.f' }), null);
  assert.equal(parseLead({ ...appointment, time: 'midnight' }), null);
  assert.equal(parseLead({ ...appointment, consent: undefined }), null);
  assert.equal(parseLead({ ...appointment, formType: 'message', message: '  ' }), null);
});

test('refuses cross-site posts and pretends success to honeypot bots', async () => {
  const env = fullEnv();
  assert.equal((await sendEmail({ request: req('/api/send-email', { body: appointment, origin: 'https://evil.example' }), env })).status, 403);
  const bot = await sendEmail({ request: req('/api/send-email', { body: { ...appointment, website: 'spam' } }), env });
  assert.equal(bot.status, 200);
  assert.equal(resendCalls().length, 0);
  assert.equal(env.DB.raw.prepare('SELECT COUNT(*) AS n FROM leads').get().n, 0);
});

test('stores the lead, emails the clinic and marks it sent', async () => {
  const env = fullEnv();
  const res = await sendEmail({ request: req('/api/send-email', { body: appointment }), env });
  assert.equal(res.status, 200);
  const row = env.DB.raw.prepare('SELECT * FROM leads').get();
  assert.equal(row.name, 'Ana López');
  assert.equal(row.preferred_time, 'urgent');
  assert.equal(row.email_sent, 1);
  assert.equal(row.status, 'new');
  const [clinic] = resendCalls();
  assert.deepEqual(clinic.to, ['info@oteodental.com']);
  assert.equal(clinic.reply_to, 'ana@example.com');
  assert.match(clinic.subject, /^\[URGENTE\] Solicitud de cita web: Ana López$/);
  assert.ok(clinic.html.includes('&lt;b&gt;mucho&lt;/b&gt;'), 'message is escaped');
});

test('no automatic reply to the patient unless Turnstile verified the request', async () => {
  await sendEmail({ request: req('/api/send-email', { body: appointment }), env: fullEnv() });
  assert.equal(resendCalls().length, 1, 'only the clinic email without Turnstile');
});

test('with Turnstile and AUTO_REPLY=on: rejects missing token, then acknowledges with fixed text only', async () => {
  const env = fullEnv({ TURNSTILE_SECRET_KEY: 's', AUTO_REPLY: 'on' });
  const blocked = await sendEmail({ request: req('/api/send-email', { body: appointment }), env });
  assert.equal(blocked.status, 403);
  const ok = await sendEmail({ request: req('/api/send-email', { body: { ...appointment, 'cf-turnstile-response': 'tok' } }), env });
  assert.equal(ok.status, 200);
  const [, ack] = resendCalls();
  assert.deepEqual(ack.to, ['ana@example.com']);
  assert.ok(!ack.html.includes('Tengo dolor') && !ack.html.includes('mucho'), 'acknowledgement does not echo reason or message');
  assert.ok(!ack.html.includes('Ana'), 'acknowledgement does not include the name typed in the form');
});

test('acknowledgement: off by default and at most one per address per day', async () => {
  const token = { ...appointment, 'cf-turnstile-response': 'tok' };
  await sendEmail({ request: req('/api/send-email', { body: token }), env: fullEnv({ TURNSTILE_SECRET_KEY: 's' }) });
  assert.equal(resendCalls().length, 1, 'no acknowledgement unless AUTO_REPLY=on');
  const env = fullEnv({ TURNSTILE_SECRET_KEY: 's', AUTO_REPLY: 'on' });
  for (let i = 0; i < 3; i++) await sendEmail({ request: req('/api/send-email', { body: { ...token, email: 'VICTIM@example.com' } }), env });
  const acks = resendCalls().filter((m) => m.to[0].toLowerCase() === 'victim@example.com');
  assert.equal(acks.length, 1, 'repeated requests to the same address get a single acknowledgement');
});

test('Turnstile tokens issued for another site or action are refused', async () => {
  for (const outcome of [{ success: true, hostname: 'evil.example', action: 'contactForm' }, { success: true, hostname: 'www.oteodental.com', action: 'login' }]) {
    stubFetch((url) => (url.includes('turnstile') ? new Response(JSON.stringify(outcome)) : new Response('{}')));
    const res = await sendEmail({ request: req('/api/send-email', { body: { ...appointment, 'cf-turnstile-response': 'x' } }), env: fullEnv({ TURNSTILE_SECRET_KEY: 's' }) });
    assert.equal(res.status, 403);
  }
});

test('Turnstile failure from Cloudflare blocks the request', async () => {
  resend = stubFetch((url) => (url.includes('turnstile') ? new Response(JSON.stringify({ success: false })) : new Response('{}')));
  const res = await sendEmail({ request: req('/api/send-email', { body: { ...appointment, 'cf-turnstile-response': 'x' } }), env: fullEnv({ TURNSTILE_SECRET_KEY: 's' }) });
  assert.equal(res.status, 403);
});

test('a lead stored in D1 is a success even if the email provider fails', async () => {
  resend = stubFetch(() => new Response('down', { status: 500 }));
  const env = fullEnv();
  const res = await sendEmail({ request: req('/api/send-email', { body: appointment }), env });
  assert.equal(res.status, 200);
  assert.equal(env.DB.raw.prepare('SELECT email_sent FROM leads').get().email_sent, 0);
});

test('fails loudly only when the lead could be neither stored nor emailed', async () => {
  resend = stubFetch(() => new Response('down', { status: 500 }));
  assert.equal((await sendEmail({ request: req('/api/send-email', { body: appointment }), env: { RESEND_API_KEY: 'k', RECIPIENT_EMAILS: 'info@oteodental.com' } })).status, 502);
  assert.equal((await sendEmail({ request: req('/api/send-email', { body: appointment }), env: {} })).status, 503);
});

test('message form is stored as kind=message', async () => {
  const env = fullEnv();
  const res = await sendEmail({ request: req('/api/send-email', { body: { name: 'Luis', email: 'l@ex.com', phone: '611222333', consent: 'on', formType: 'message', message: '¿Abrís en agosto?' } }), env });
  assert.equal(res.status, 200);
  assert.equal(env.DB.raw.prepare('SELECT kind FROM leads').get().kind, 'message');
});

test('event endpoint counts valid conversions and rejects anything else', async () => {
  const env = fullEnv();
  const send = (body, origin) => trackEvent({ request: req('/api/event', { body, origin, contentType: 'text/plain' }), env });
  assert.equal((await send({ type: 'call', page: '/implantes-dentales/', source: 'google' })).status, 204);
  assert.equal((await send({ type: 'call', page: '/implantes-dentales/', source: 'google' })).status, 204);
  assert.equal((await send({ type: 'call', page: '/implantes-dentales/', source: 'weird' })).status, 204);
  assert.equal((await send({ type: 'hack', page: '/' })).status, 422);
  assert.equal((await send({ type: 'call', page: 'https://evil/' })).status, 422);
  assert.equal((await send({ type: 'call', page: '/' }, 'https://evil.example')).status, 403);
  assert.equal((await send({ type: 'form_appointment', page: '/invisalign/', source: 'ai' })).status, 204);
  const rows = env.DB.raw.prepare('SELECT source, count FROM events ORDER BY source').all();
  assert.deepEqual(rows.map((r) => [r.source, r.count]), [['ai', 1], ['direct', 1], ['google', 2]]);
});
