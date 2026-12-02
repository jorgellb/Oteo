/**
 * Verifies the Cloudflare Access JWT that Access adds to every request it lets
 * through (`Cf-Access-Jwt-Assertion`). The admin panel is protected by an
 * Access application on /admin*; this check is defence in depth, so the panel
 * stays closed if Access is ever misconfigured or bypassed.
 *
 * Needs ACCESS_TEAM_DOMAIN (e.g. "oteo.cloudflareaccess.com") and ACCESS_AUD
 * (the application's Audience tag). Without them the panel never opens.
 */
const b64urlToBytes = (s) => {
  const pad = s.length % 4 === 2 ? '==' : s.length % 4 === 3 ? '=' : '';
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + pad);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};
const decodeJson = (s) => JSON.parse(new TextDecoder().decode(b64urlToBytes(s)));

let jwksCache = { url: '', at: 0, keys: [] };

const getKeys = async (certsUrl) => {
  const now = Date.now();
  if (jwksCache.url === certsUrl && now - jwksCache.at < 60 * 60 * 1000 && jwksCache.keys.length) return jwksCache.keys;
  const res = await fetch(certsUrl);
  if (!res.ok) throw new Error(`certs ${res.status}`);
  const body = await res.json();
  jwksCache = { url: certsUrl, at: now, keys: Array.isArray(body.keys) ? body.keys : [] };
  return jwksCache.keys;
};

/** For tests: forget cached signing keys. */
export const resetAccessCache = () => {
  jwksCache = { url: '', at: 0, keys: [] };
};

export const verifyAccess = async (request, env, nowSeconds = Math.floor(Date.now() / 1000)) => {
  const team = String(env.ACCESS_TEAM_DOMAIN || '').replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const aud = env.ACCESS_AUD;
  if (!team || !aud) return { ok: false, reason: 'not_configured' };

  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  if (!token) return { ok: false, reason: 'missing_token' };
  const parts = token.split('.');
  if (parts.length !== 3) return { ok: false, reason: 'malformed' };

  let header;
  let payload;
  try {
    header = decodeJson(parts[0]);
    payload = decodeJson(parts[1]);
  } catch {
    return { ok: false, reason: 'malformed' };
  }
  if (header.alg !== 'RS256' || !header.kid) return { ok: false, reason: 'bad_alg' };

  let keys;
  try {
    keys = await getKeys(`https://${team}/cdn-cgi/access/certs`);
  } catch (error) {
    console.error('access: cannot load certs', error);
    return { ok: false, reason: 'certs_unavailable' };
  }
  const jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) return { ok: false, reason: 'unknown_key' };

  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const valid = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    key,
    b64urlToBytes(parts[2]),
    new TextEncoder().encode(`${parts[0]}.${parts[1]}`),
  );
  if (!valid) return { ok: false, reason: 'bad_signature' };

  const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!audiences.includes(aud)) return { ok: false, reason: 'bad_audience' };
  if (payload.iss !== `https://${team}`) return { ok: false, reason: 'bad_issuer' };
  const skew = 60;
  if (typeof payload.exp !== 'number' || payload.exp + skew < nowSeconds) return { ok: false, reason: 'expired' };
  if (typeof payload.nbf === 'number' && payload.nbf - skew > nowSeconds) return { ok: false, reason: 'not_yet_valid' };

  return { ok: true, email: typeof payload.email === 'string' ? payload.email : '' };
};
