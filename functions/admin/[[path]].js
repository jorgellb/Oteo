/**
 * Cloudflare Pages Function — /admin/*  (private panel)
 *   GET  /admin/                      requests + conversion counters
 *   GET  /admin/leads.csv             export
 *   POST /admin/leads/:id/status      change status (new | contacted | booked | closed)
 *   POST /admin/leads/:id/delete      erase a request (right to erasure)
 *
 * Protect /admin* with a Cloudflare Access application. This function also
 * verifies the Access JWT itself (ACCESS_TEAM_DOMAIN + ACCESS_AUD) and refuses
 * to open without it. Bindings/vars: DB, ACCESS_TEAM_DOMAIN, ACCESS_AUD,
 * LEAD_RETENTION_DAYS (default 365).
 */
import { verifyAccess } from '../../server/access.js';
import { hasDb, listLeads, countByStatus, eventStats, updateLeadStatus, deleteLead, purgeOldLeads, STATUSES } from '../../server/db.js';
import { renderAdmin, leadsCsv, SECURITY_HEADERS } from '../../server/admin-page.js';

const text = (body, status) => new Response(body, { status, headers: { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' } });
const back = (url, notice) => {
  const to = new URL('/admin/', url);
  if (notice) to.searchParams.set('notice', notice);
  return new Response(null, { status: 303, headers: { Location: to.pathname + to.search, 'Cache-Control': 'no-store' } });
};

export async function onRequest({ request, env }) {
  const auth = await verifyAccess(request, env);
  if (!auth.ok) {
    return text(auth.reason === 'not_configured' ? 'Panel no configurado.' : 'Acceso denegado.', auth.reason === 'not_configured' ? 503 : 403);
  }

  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/admin';

  if (request.method === 'POST') {
    // Same-origin forms only (defence against cross-site requests).
    let originHost = '';
    try {
      originHost = new URL(request.headers.get('Origin') || '').host;
    } catch {
      originHost = '';
    }
    if (originHost !== url.host) return text('Origen no permitido.', 403);
    const match = path.match(/^\/admin\/leads\/(\d{1,10})\/(status|delete)$/);
    if (!match) return text('No encontrado.', 404);
    const id = Number(match[1]);
    if (match[2] === 'status') {
      const form = await request.formData();
      const status = String(form.get('status') || '');
      if (!STATUSES.includes(status)) return text('Estado no válido.', 422);
      const ok = await updateLeadStatus(env, id, status);
      return back(url, ok ? `Solicitud nº ${id} actualizada.` : 'No se ha podido actualizar.');
    }
    const ok = await deleteLead(env, id);
    return back(url, ok ? `Solicitud nº ${id} borrada.` : 'No se ha podido borrar.');
  }

  if (request.method !== 'GET') return text('Método no permitido.', 405);

  const status = STATUSES.includes(url.searchParams.get('status')) ? url.searchParams.get('status') : '';

  if (path === '/admin/leads.csv') {
    const leads = await listLeads(env, { status, limit: 5000 });
    return new Response(leadsCsv(leads), {
      headers: {
        ...SECURITY_HEADERS,
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="oteo-solicitudes-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }
  if (path !== '/admin') return text('No encontrado.', 404);

  const retention = Number(env.LEAD_RETENTION_DAYS || 365);
  try {
    await purgeOldLeads(env, retention);
  } catch (error) {
    console.error('admin: purge failed', error);
  }
  const [leads, counts, stats] = await Promise.all([listLeads(env, { status }), countByStatus(env), eventStats(env, 30)]);
  const notice = (url.searchParams.get('notice') || '').slice(0, 120);
  return new Response(renderAdmin({ leads, counts, stats, status, user: auth.email, notice, dbReady: hasDb(env) }), { headers: SECURITY_HEADERS });
}
