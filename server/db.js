/**
 * Cloudflare D1 access for leads and conversion counters (binding `DB`).
 * Every function is a no-op (or returns empty data) when the binding is
 * missing, so the site keeps working before the database is set up.
 */

export const STATUSES = ['new', 'contacted', 'booked', 'closed'];
export const EVENT_TYPES = ['call', 'email', 'directions', 'form_appointment', 'form_message', 'review_click'];
export const SOURCES = ['google', 'bing', 'other_search', 'ai', 'social', 'maps', 'referral', 'internal', 'direct'];

export const hasDb = (env) => Boolean(env.DB && typeof env.DB.prepare === 'function');

export const saveLead = async (env, lead) => {
  if (!hasDb(env)) return null;
  const row = await env.DB.prepare(
    `INSERT INTO leads (kind, name, email, phone, reason, preferred_time, message, lang, page)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9) RETURNING id`,
  )
    .bind(lead.kind, lead.name, lead.email, lead.phone, lead.reason || null, lead.time || null, lead.message || null, lead.lang, lead.page || null)
    .first();
  return row?.id ?? null;
};

/** Requests from this email address in the last 24 h (including the current one). */
export const recentLeadsFrom = async (env, email) => {
  if (!hasDb(env)) return Infinity;
  const row = await env.DB.prepare(
    "SELECT COUNT(*) AS n FROM leads WHERE email = ?1 COLLATE NOCASE AND created_at >= strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-1 day')",
  )
    .bind(email)
    .first();
  return Number(row?.n ?? 0);
};

export const markEmailSent = async (env, id) => {
  if (!hasDb(env) || !id) return;
  await env.DB.prepare('UPDATE leads SET email_sent = 1 WHERE id = ?1').bind(id).run();
};

export const recordEvent = async (env, { day, type, page, source }) => {
  if (!hasDb(env)) return;
  await env.DB.prepare(
    `INSERT INTO events (day, type, page, source, count) VALUES (?1, ?2, ?3, ?4, 1)
     ON CONFLICT (day, type, page, source) DO UPDATE SET count = count + 1`,
  )
    .bind(day, type, page, source)
    .run();
};

export const listLeads = async (env, { status, limit = 200 } = {}) => {
  if (!hasDb(env)) return [];
  const query = STATUSES.includes(status)
    ? env.DB.prepare('SELECT * FROM leads WHERE status = ?1 ORDER BY created_at DESC LIMIT ?2').bind(status, limit)
    : env.DB.prepare('SELECT * FROM leads ORDER BY created_at DESC LIMIT ?1').bind(limit);
  const { results } = await query.all();
  return results ?? [];
};

export const countByStatus = async (env) => {
  if (!hasDb(env)) return {};
  const { results } = await env.DB.prepare('SELECT status, COUNT(*) AS n FROM leads GROUP BY status').all();
  return Object.fromEntries((results ?? []).map((r) => [r.status, r.n]));
};

export const updateLeadStatus = async (env, id, status) => {
  if (!hasDb(env) || !STATUSES.includes(status) || !Number.isInteger(id)) return false;
  const res = await env.DB.prepare("UPDATE leads SET status = ?1, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?2")
    .bind(status, id)
    .run();
  return (res?.meta?.changes ?? 0) > 0;
};

export const deleteLead = async (env, id) => {
  if (!hasDb(env) || !Number.isInteger(id)) return false;
  const res = await env.DB.prepare('DELETE FROM leads WHERE id = ?1').bind(id).run();
  return (res?.meta?.changes ?? 0) > 0;
};

/** Removes leads older than the retention period (days). */
export const purgeOldLeads = async (env, days) => {
  if (!hasDb(env) || !(days > 0)) return 0;
  const res = await env.DB.prepare(
    "DELETE FROM leads WHERE created_at < strftime('%Y-%m-%dT%H:%M:%fZ', 'now', ?1)",
  )
    .bind(`-${Math.floor(days)} days`)
    .run();
  return res?.meta?.changes ?? 0;
};

/** Conversion totals for the last `days` days. */
export const eventStats = async (env, days = 30) => {
  if (!hasDb(env)) return { byType: [], byPage: [], bySource: [], byDay: [] };
  const since = `-${Math.floor(days)} days`;
  const run = (sql) => env.DB.prepare(sql).bind(since).all().then((r) => r.results ?? []);
  const [byType, byPage, bySource, byDay] = await Promise.all([
    run("SELECT type, SUM(count) AS n FROM events WHERE day >= date('now', ?1) GROUP BY type ORDER BY n DESC"),
    run("SELECT page, SUM(count) AS n FROM events WHERE day >= date('now', ?1) GROUP BY page ORDER BY n DESC LIMIT 15"),
    run("SELECT source, SUM(count) AS n FROM events WHERE day >= date('now', ?1) GROUP BY source ORDER BY n DESC"),
    run("SELECT day, SUM(count) AS n FROM events WHERE day >= date('now', ?1) GROUP BY day ORDER BY day"),
  ]);
  return { byType, byPage, bySource, byDay };
};
