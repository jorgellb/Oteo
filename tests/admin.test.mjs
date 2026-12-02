import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createD1, stubFetch, req } from './helpers.mjs';
import { verifyAccess, resetAccessCache } from '../server/access.js';
import { leadsCsv } from '../server/admin-page.js';
import { onRequest as admin } from '../functions/admin/[[path]].js';

const TEAM = 'oteo.cloudflareaccess.com';
const AUD = 'aud-123';
const b64url = (input) => Buffer.from(typeof input === 'string' ? input : new Uint8Array(input)).toString('base64url');

let keys;
let jwk;
beforeEach(async () => {
  resetAccessCache();
  keys = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
  jwk = { ...(await crypto.subtle.exportKey('jwk', keys.publicKey)), kid: 'k1', alg: 'RS256' };
  stubFetch((url) => (url === `https://${TEAM}/cdn-cgi/access/certs` ? new Response(JSON.stringify({ keys: [jwk] })) : new Response('nope', { status: 404 })));
});

const sign = async (payload, { kid = 'k1', key = keys.privateKey } = {}) => {
  const head = b64url(JSON.stringify({ alg: 'RS256', kid, typ: 'JWT' }));
  const body = b64url(JSON.stringify(payload));
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(`${head}.${body}`));
  return `${head}.${body}.${b64url(sig)}`;
};
const now = Math.floor(Date.now() / 1000);
const good = { aud: [AUD], iss: `https://${TEAM}`, exp: now + 600, iat: now, email: 'alvaro@oteodental.com' };
const env = (extra = {}) => ({ ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD, ...extra });
const withJwt = (token, path = '/admin/', opts = {}) => req(path, { method: 'GET', contentType: null, ...opts, headers: { 'Cf-Access-Jwt-Assertion': token, ...(opts.headers || {}) } });

test('Access JWT: valid token passes, everything else is refused', async () => {
  assert.deepEqual(await verifyAccess(withJwt(await sign(good)), env()), { ok: true, email: 'alvaro@oteodental.com' });
  assert.equal((await verifyAccess(withJwt(await sign({ ...good, aud: ['other'] })), env())).reason, 'bad_audience');
  assert.equal((await verifyAccess(withJwt(await sign({ ...good, iss: 'https://evil.cloudflareaccess.com' })), env())).reason, 'bad_issuer');
  assert.equal((await verifyAccess(withJwt(await sign({ ...good, exp: now - 3600 })), env())).reason, 'expired');
  const other = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign']);
  assert.equal((await verifyAccess(withJwt(await sign(good, { key: other.privateKey })), env())).reason, 'bad_signature');
  assert.equal((await verifyAccess(withJwt(await sign(good, { kid: 'nope' })), env())).reason, 'unknown_key');
  assert.equal((await verifyAccess(withJwt('a.b'), env())).reason, 'malformed');
  assert.equal((await verifyAccess(req('/admin/', { method: 'GET' }), env())).reason, 'missing_token');
  assert.equal((await verifyAccess(withJwt(await sign(good)), {})).reason, 'not_configured');
});

test('panel stays closed without Access configuration or token', async () => {
  assert.equal((await admin({ request: withJwt(await sign(good)), env: {} })).status, 503);
  assert.equal((await admin({ request: req('/admin/', { method: 'GET' }), env: env() })).status, 403);
});

test('panel lists leads escaped, with security headers', async () => {
  const DB = createD1();
  DB.raw.prepare("INSERT INTO leads (kind, name, email, phone, reason, preferred_time, message, lang) VALUES ('appointment', '<script>alert(1)</script>', 'a@b.co', '600000000', 'Tengo dolor', 'urgent', 'hola', 'es')").run();
  const res = await admin({ request: withJwt(await sign(good)), env: env({ DB }) });
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(!html.includes('<script>alert(1)'));
  assert.match(res.headers.get('Content-Security-Policy'), /default-src 'none'/);
  assert.equal(res.headers.get('X-Robots-Tag'), 'noindex, nofollow');
});

test('status update and deletion require same-origin POST', async () => {
  const DB = createD1();
  DB.raw.prepare("INSERT INTO leads (kind, name, email, phone, lang) VALUES ('message', 'Luis', 'l@ex.com', '611222333', 'es')").run();
  const token = await sign(good);
  const form = (path, data, origin) =>
    new Request(`https://www.oteodental.com${path}`, { method: 'POST', headers: { 'Cf-Access-Jwt-Assertion': token, ...(origin ? { Origin: origin } : {}) }, body: new URLSearchParams(data) });
  assert.equal((await admin({ request: form('/admin/leads/1/status', { status: 'booked' }, 'https://evil.example'), env: env({ DB }) })).status, 403);
  assert.equal((await admin({ request: form('/admin/leads/1/status', { status: 'booked' }), env: env({ DB }) })).status, 403);
  assert.equal((await admin({ request: form('/admin/leads/1/status', { status: 'hacked' }, 'https://www.oteodental.com'), env: env({ DB }) })).status, 422);
  assert.equal((await admin({ request: form('/admin/leads/1/status', { status: 'booked' }, 'https://www.oteodental.com'), env: env({ DB }) })).status, 303);
  assert.equal(DB.raw.prepare('SELECT status FROM leads WHERE id = 1').get().status, 'booked');
  assert.equal((await admin({ request: form('/admin/leads/1/delete', {}, 'https://www.oteodental.com'), env: env({ DB }) })).status, 303);
  assert.equal(DB.raw.prepare('SELECT COUNT(*) AS n FROM leads').get().n, 0);
});

test('old leads are purged on panel load', async () => {
  const DB = createD1();
  DB.raw.prepare("INSERT INTO leads (kind, name, email, phone, lang, created_at) VALUES ('message', 'Old', 'o@ex.com', '611222333', 'es', '2020-01-01T00:00:00.000Z')").run();
  DB.raw.prepare("INSERT INTO leads (kind, name, email, phone, lang) VALUES ('message', 'New', 'n@ex.com', '611222333', 'es')").run();
  await admin({ request: withJwt(await sign(good)), env: env({ DB, LEAD_RETENTION_DAYS: '365' }) });
  assert.deepEqual(DB.raw.prepare('SELECT name FROM leads').all().map((r) => r.name), ['New']);
});

test('CSV neutralises spreadsheet formulas', () => {
  const csv = leadsCsv([{ id: 1, name: '=HYPERLINK("http://evil")', message: '+1 call', phone: '-2' }]);
  assert.ok(csv.includes(`"'=HYPERLINK(""http://evil"")"`));
  assert.ok(csv.includes(`"'+1 call"`));
  assert.ok(csv.includes(`"'-2"`));
});
