/**
 * Server-rendered admin panel (no JavaScript): requests received from the
 * forms and anonymous conversion counters. Everything stored comes from
 * website visitors, so every value is escaped.
 */
import { escapeHtml as e } from './http.js';
import { STATUSES } from './db.js';

const STATUS_LABEL = { new: 'Nueva', contacted: 'Llamada', booked: 'Citada', closed: 'Cerrada' };
const TIME_LABEL = { morning: 'Mañanas', afternoon: 'Tardes', urgent: 'URGENTE' };
const EVENT_LABEL = {
  call: 'Clic en llamar',
  email: 'Clic en email',
  directions: 'Clic en «Cómo llegar»',
  form_appointment: 'Formularios de cita enviados',
  form_message: 'Consultas enviadas',
  review_click: 'Clics para dejar reseña',
};
const SOURCE_LABEL = {
  google: 'Google', bing: 'Bing', other_search: 'Otros buscadores', ai: 'Asistentes de IA (ChatGPT, Perplexity…)', social: 'Redes sociales', maps: 'Google Maps',
  referral: 'Otras webs', internal: 'Navegación interna', direct: 'Directo',
};

export const SECURITY_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
};

const fmtDate = (iso) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return e(iso);
  return e(new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', dateStyle: 'short', timeStyle: 'short' }).format(d));
};

const table = (rows, label, map = {}) =>
  rows.length
    ? `<table class="mini"><tbody>${rows.map((r) => `<tr><td>${e(map[r[label]] ?? r[label])}</td><td class="num">${e(r.n)}</td></tr>`).join('')}</tbody></table>`
    : '<p class="muted">Sin datos todavía.</p>';

export const renderAdmin = ({ leads, counts, stats, status, user, notice, dbReady }) => {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const tabs = [['', `Todas (${total})`], ...STATUSES.map((s) => [s, `${STATUS_LABEL[s]} (${counts[s] ?? 0})`])]
    .map(([s, label]) => `<a href="/admin/${s ? `?status=${s}` : ''}" class="tab${(status || '') === s ? ' on' : ''}">${e(label)}</a>`)
    .join('');

  const rows = leads
    .map(
      (l) => `
      <tr class="${l.preferred_time === 'urgent' ? 'urgent' : ''}">
        <td class="nowrap">${fmtDate(l.created_at)}<br><span class="muted">#${e(l.id)} · ${l.kind === 'message' ? 'Consulta' : 'Cita'} · ${e(String(l.lang).toUpperCase())}</span></td>
        <td><strong>${e(l.name)}</strong><br><a href="tel:${e(String(l.phone).replace(/[^+\d]/g, ''))}">${e(l.phone)}</a><br><a href="mailto:${e(l.email)}">${e(l.email)}</a></td>
        <td>${e(l.reason || '—')}<br><span class="${l.preferred_time === 'urgent' ? 'tag-urgent' : 'muted'}">${e(TIME_LABEL[l.preferred_time] ?? '')}</span></td>
        <td class="msg">${e(l.message || '')}${l.page ? `<br><span class="muted">Desde ${e(l.page)}</span>` : ''}</td>
        <td class="nowrap">
          <form method="post" action="/admin/leads/${e(l.id)}/status" class="inline">
            <select name="status">${STATUSES.map((s) => `<option value="${s}"${l.status === s ? ' selected' : ''}>${STATUS_LABEL[s]}</option>`).join('')}</select>
            <button type="submit">Guardar</button>
          </form>
          <span class="muted">${l.email_sent ? 'Email enviado' : 'Sin email'}</span>
          <form method="post" action="/admin/leads/${e(l.id)}/delete" class="inline del">
            <button type="submit" class="danger" title="Borrar definitivamente (derecho de supresión)">Borrar</button>
          </form>
        </td>
      </tr>`,
    )
    .join('');

  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>Panel · Oteo Dental</title>
<style>
  :root{--ink:#1d2125;--bronze:#88664e;--accent:#7a5b43;--sand:#faf8f5;--line:#e3d8cb;--muted:#6e757b}
  *{box-sizing:border-box}body{margin:0;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--sand)}
  header{background:var(--ink);color:#fff;padding:18px 24px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
  header h1{font-size:18px;margin:0;letter-spacing:.04em}header span{opacity:.7;font-size:13px}
  main{padding:24px;max-width:1400px;margin:0 auto}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-bottom:28px}
  .card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px}
  .card h2{font-size:13px;text-transform:uppercase;letter-spacing:.12em;color:var(--muted);margin:0 0 10px}
  .tabs{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 16px}.tab{padding:7px 12px;border-radius:9px;border:1px solid var(--line);background:#fff;color:var(--ink);text-decoration:none;font-size:14px}
  .tab.on{background:var(--accent);border-color:var(--accent);color:#fff}
  table{width:100%;border-collapse:collapse;background:#fff}th,td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
  th{font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);background:var(--sand)}
  .mini td{padding:5px 0;border:0}.num{text-align:right;font-variant-numeric:tabular-nums;font-weight:700}
  .muted{color:var(--muted);font-size:13px}.nowrap{white-space:nowrap}.msg{max-width:380px;white-space:pre-line}
  tr.urgent td{background:#fff6f0}.tag-urgent{color:#b4471b;font-weight:700;font-size:13px}
  a{color:var(--accent)}select,button{font:inherit;padding:5px 8px;border-radius:8px;border:1px solid var(--line);background:#fff}
  button{cursor:pointer;background:var(--accent);color:#fff;border-color:var(--accent)}button.danger{background:#fff;color:#b42318;border-color:#f1c4bd}
  .inline{display:inline-flex;gap:6px;margin:0 0 6px}.del{display:block;margin-top:6px}
  .notice{padding:12px 16px;border-radius:10px;background:#fff;border:1px solid var(--line);margin-bottom:16px}
  .wrap{overflow-x:auto;border:1px solid var(--line);border-radius:14px}
  .bar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
</style></head>
<body>
<header><h1>OTEO DENTAL · Panel</h1><span>${e(user || '')}</span></header>
<main>
  ${notice ? `<p class="notice">${e(notice)}</p>` : ''}
  ${dbReady ? '' : '<p class="notice">La base de datos (D1) no está conectada: el panel no tiene datos. Revisa el README, apartado «Panel y registro de solicitudes».</p>'}
  <section class="grid" aria-label="Conversiones de los últimos 30 días">
    <div class="card"><h2>Conversiones · 30 días</h2>${table(stats.byType, 'type', EVENT_LABEL)}</div>
    <div class="card"><h2>Páginas que más convierten</h2>${table(stats.byPage, 'page')}</div>
    <div class="card"><h2>Origen del tráfico</h2>${table(stats.bySource, 'source', SOURCE_LABEL)}</div>
  </section>
  <div class="bar"><h2 style="margin:0;font-size:20px">Solicitudes</h2><a href="/admin/leads.csv${status ? `?status=${e(status)}` : ''}">Descargar CSV</a></div>
  <nav class="tabs">${tabs}</nav>
  <div class="wrap"><table>
    <thead><tr><th>Fecha</th><th>Paciente</th><th>Motivo</th><th>Mensaje</th><th>Estado</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="5" class="muted">No hay solicitudes.</td></tr>'}</tbody>
  </table></div>
  <p class="muted">Las solicitudes se borran automáticamente pasados los meses de conservación configurados (LEAD_RETENTION_DAYS, 365 días por defecto).</p>
</main></body></html>`;
};

/** CSV with protection against spreadsheet formula injection. */
export const leadsCsv = (leads) => {
  const cols = ['id', 'created_at', 'kind', 'status', 'name', 'phone', 'email', 'reason', 'preferred_time', 'message', 'lang', 'page', 'email_sent'];
  const cell = (v) => {
    let s = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  };
  return '﻿' + [cols.join(';'), ...leads.map((l) => cols.map((c) => cell(l[c])).join(';'))].join('\r\n');
};
