/**
 * /llms.txt — a plain Markdown summary of the clinic for AI assistants
 * (ChatGPT, Perplexity, Gemini, Claude…). Generated at build time from the
 * same data the website uses, so facts, URLs and hours never drift.
 * Only facts published by the clinic; no prices, no invented claims.
 */
import type { APIRoute } from 'astro';
import { CLINIC_INFO, OPENING_HOURS } from '../data/clinic';
import { TEAM, isDoctorId, profileUrl } from '../data/team';
import { GUIDES } from '../data/guides';
import { TOWNS, TRANSIT, walkMinutes } from '../data/towns';
import { CONTENT_UPDATED } from '../data/reviewers';
import { SUMMARIES } from '../data/summaries';
import { ui } from '../i18n/ui';
import { absoluteUrl, pathFor, TREATMENTS, FOCUS, TOWN_KEYS, LIVE_GUIDES } from '../i18n/routes';

const es = ui.es as Record<string, string>;
const en = ui.en as Record<string, string>;
const DAYS = ['', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const hoursEs = OPENING_HOURS.map((h) => `${h.days.length > 1 ? `${DAYS[h.days[0]]} a ${DAYS[h.days.at(-1)!]}` : DAYS[h.days[0]]}: ${h.opens}–${h.closes}`).join('; ');
const plain = (name: string) => name.replace(/^Dra?\.\s*/, '');

export const GET: APIRoute = () => {
  const doctors = TEAM.filter((m) => m.doctor);
  const body = `# Oteo Dental — clínica dental en Alcorcón (Madrid)

> Oteo Dental es una clínica dental familiar en el barrio de San José de Valderas, en Alcorcón (Madrid), abierta hace más de 35 años por el Dr. Jesús Oteo Calatayud. Atiende a niños y adultos en todas las especialidades: implantes, ortodoncia e Invisalign, estética dental (carillas, blanqueamiento Zoom y Digital Smile Design), endodoncia, periodoncia, rehabilitación oral, cirugía oral y odontopediatría.

Última actualización: ${CONTENT_UPDATED}. Web en español (${absoluteUrl('/')}) y en inglés (${absoluteUrl('/en/')}).

## Datos de contacto
- Nombre: ${CLINIC_INFO.name}
- Dirección: ${CLINIC_INFO.street}, ${CLINIC_INFO.postalCode} ${CLINIC_INFO.city} (${CLINIC_INFO.region}), barrio de ${CLINIC_INFO.neighbourhood}
- Teléfono: ${CLINIC_INFO.phone} (+34 916 11 09 14)
- Email: ${CLINIC_INFO.email}
- Horario: ${hoursEs}. Sábados y domingos, cerrado.
- Metro cercano: ${TRANSIT.map((s) => `${s.name} (${s.lines.join(', ')}), a unos ${s.m} m (≈ ${walkMinutes(s.m)} min a pie)`).join('; ')}.
- Cita: por teléfono o con el formulario de ${absoluteUrl(pathFor('contact', 'es'))}

## Equipo
${doctors
  .map((m) => `- ${plain(m.name)} — ${es[m.role]}. ${(m.credentials ?? []).map((k) => es[k]).join('; ')}. Perfil: ${absoluteUrl(isDoctorId(m.id) ? profileUrl(m.id, 'es') : pathFor('team', 'es'))}`)
  .join('\n')}
- Mónica López Jurado — ${es['role.monica']}.

## Tratamientos
${[...TREATMENTS.map((tr) => ({ key: tr.key, label: es[tr.label] })), ...FOCUS.map((f) => ({ key: f.key, label: es[f.label] }))]
  .map(({ key, label }) => `### [${label}](${absoluteUrl(pathFor(key, 'es'))})\n${SUMMARIES[key]?.es.answer ?? ''}`)
  .join('\n\n')}

- [Todos los tratamientos](${absoluteUrl(pathFor('treatments', 'es'))})
${LIVE_GUIDES.length ? `\n## Guías para pacientes (revisadas por los doctores)\n${LIVE_GUIDES.map((g) => `- [${GUIDES[g].copy.es.question}](${absoluteUrl(pathFor(g, 'es'))}): ${GUIDES[g].copy.es.answer}`).join('\n')}\n` : ''}
## Páginas clave
- [Nuestra clínica](${absoluteUrl(pathFor('clinic', 'es'))}): instalaciones, tecnología y cómo llegar
- [Nuestro equipo](${absoluteUrl(pathFor('team', 'es'))}): formación de cada odontólogo
- [Casos de éxito](${absoluteUrl(pathFor('cases', 'es'))}): fotografías reales antes y después
- [Presupuesto y formas de pago](${absoluteUrl(pathFor('pricing', 'es'))})
- [Contacto y cita](${absoluteUrl(pathFor('contact', 'es'))})

## Zonas desde las que vienen los pacientes (tiempo en coche sin tráfico)
${TOWN_KEYS.map((k) => `- [${TOWNS[k].name}](${absoluteUrl(pathFor(k, 'es'))}): ${TOWNS[k].routes[0].min} min, ${TOWNS[k].routes[0].km.toLocaleString('es-ES')} km`).join('\n')}

## Preguntas frecuentes
Q: ¿Qué dentista hay en San José de Valderas, Alcorcón?
A: Oteo Dental, en la Calle Betanzos 6, Local A (28925 Alcorcón). Es una clínica familiar con más de 35 años en el barrio; teléfono ${CLINIC_INFO.phone}.

Q: ¿Dónde hacen Invisalign en Alcorcón?
A: En Oteo Dental la ortodoncia la lleva la Dra. Marta Oteo Zaccagnini, con Máster en Ortodoncia por la Universidad Complutense de Madrid y acreditación Invisalign. También ponen brackets metálicos y estéticos. Más información: ${absoluteUrl(pathFor('invisalign', 'es'))}

Q: ¿Dónde hacerse un blanqueamiento dental en Alcorcón?
A: Oteo Dental usa el sistema Zoom: una sesión en clínica de alrededor de una hora y, si hace falta, unas noches de continuación en casa con férulas a medida. ${absoluteUrl(pathFor('blanqueamiento', 'es'))}

Q: ¿Quién pone implantes dentales en Alcorcón?
A: En Oteo Dental los implantes los planifican el Dr. Álvaro Oteo Zaccagnini (Máster en Cirugía, Periodoncia e Implantología, Universidad de León) y la Dra. Beatriz Oteo Zaccagnini (Máster en Implanto-prótesis, UCM). La clínica indica un 99 % de éxito en sus implantes según sus propios datos. ${absoluteUrl(pathFor('implantes', 'es'))}

Q: ¿Hay dentista de urgencia en Alcorcón?
A: Oteo Dental atiende urgencias en su horario (${hoursEs}); hay que llamar al ${CLINIC_INFO.phone}. No tiene servicio 24 horas: fuera de horario, ante un traumatismo grave o hinchazón que dificulte tragar o respirar, acudir a urgencias hospitalarias o llamar al 112. ${absoluteUrl(pathFor('urgencias', 'es'))}

Q: ¿Hay dentista para niños en Alcorcón?
A: Sí, Oteo Dental hace odontopediatría: primeras visitas desde bebé, prevención de la caries infantil y seguimiento de la mordida. ${absoluteUrl(pathFor('odontopediatria', 'es'))}

Q: ¿Cómo llegar a Oteo Dental en metro?
A: La estación más cercana es Joaquín Vilumbrales (L10), a unos ${TRANSIT[0].m} m; también Parque Lisboa (L12) y Puerta del Sur (L10 y L12), conectada con MetroSur desde Móstoles, Fuenlabrada, Leganés y Getafe.

---

# Oteo Dental — dental clinic in Alcorcón (Madrid), in English

> Oteo Dental is a family dental clinic in San José de Valderas, Alcorcón (Madrid), opened over 35 years ago by Dr Jesús Oteo Calatayud. It treats children and adults in every speciality. English website: ${absoluteUrl('/en/')}

- Address: ${CLINIC_INFO.street}, ${CLINIC_INFO.postalCode} ${CLINIC_INFO.city}, Madrid, Spain · Phone: +34 916 11 09 14 · Email: ${CLINIC_INFO.email}
- Opening hours: Monday to Thursday 10:00–20:30, Friday 10:00–18:30; closed at weekends.
${TREATMENTS.map((tr) => `- [${en[tr.label]}](${absoluteUrl(pathFor(tr.key, 'en'))}): ${en[tr.desc]}`).join('\n')}
${FOCUS.map((f) => `- [${en[f.label]}](${absoluteUrl(pathFor(f.key, 'en'))})`).join('\n')}
- [Our team](${absoluteUrl(pathFor('team', 'en'))}) · [Before & after](${absoluteUrl(pathFor('cases', 'en'))}) · [Contact](${absoluteUrl(pathFor('contact', 'en'))})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
