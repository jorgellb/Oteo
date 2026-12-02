/**
 * Test helpers: a D1-compatible database on top of Node's built-in SQLite
 * (same SQL, same migrations) and a fetch stub.
 */
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, readdirSync } from 'node:fs';

export const createD1 = () => {
  const db = new DatabaseSync(':memory:');
  const dir = new URL('../migrations/', import.meta.url);
  for (const f of readdirSync(dir).sort()) db.exec(readFileSync(new URL(f, dir), 'utf8'));
  const statement = (sql, params = []) => ({
    bind: (...p) => statement(sql, p),
    first: async () => db.prepare(sql).get(...params) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...params) }),
    run: async () => {
      const r = db.prepare(sql).run(...params);
      return { meta: { changes: Number(r.changes) } };
    },
  });
  return { prepare: (sql) => statement(sql), raw: db };
};

/** Replaces global fetch; returns the list of recorded calls. */
export const stubFetch = (handler) => {
  const calls = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    return handler(String(url), init);
  };
  return calls;
};

export const req = (path, { method = 'POST', body, origin = 'https://www.oteodental.com', headers = {}, contentType = 'application/json' } = {}) =>
  new Request(`https://www.oteodental.com${path}`, {
    method,
    headers: { ...(contentType ? { 'Content-Type': contentType } : {}), ...(origin ? { Origin: origin } : {}), ...headers },
    body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });
