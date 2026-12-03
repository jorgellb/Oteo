import { defaultLang, languages } from './ui';
import { GUIDE_STATUS } from '../data/guideStatus';

export type Lang = keyof typeof languages;
export const LANGS = Object.keys(languages) as Lang[];

export const SITE_URL = 'https://www.oteodental.com';

/**
 * Every page of the site, keyed by a stable id, with its URL in each language.
 * This is the single source of truth for hreflang, the language switcher,
 * breadcrumbs, menus and internal links. Spanish URLs keep the ones of the
 * previous oteodental.com where a page already existed.
 */
export const ROUTES = {
  home: { es: '/', en: '/en/' },
  treatments: { es: '/tratamientos-dentales/', en: '/en/dental-treatments/' },
  team: { es: '/nuestro-equipo/', en: '/en/our-team/' },
  clinic: { es: '/nuestra-clinica/', en: '/en/our-clinic/' },
  cases: { es: '/casos-de-exito/', en: '/en/before-and-after/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  pricing: { es: '/presupuesto-y-financiacion/', en: '/en/pricing-and-payment/' },
  ortodoncia: { es: '/ortodoncia/', en: '/en/orthodontics/' },
  implantes: { es: '/implantes-dentales/', en: '/en/dental-implants/' },
  odontopediatria: { es: '/odontopediatria/', en: '/en/childrens-dentistry/' },
  endodoncia: { es: '/endodoncia/', en: '/en/root-canal-treatment/' },
  estetica: { es: '/estetica-dental/', en: '/en/cosmetic-dentistry/' },
  rehabilitacion: { es: '/rehabilitacion-oral/', en: '/en/oral-rehabilitation/' },
  periodoncia: { es: '/periodoncia/', en: '/en/periodontics/' },
  cirugia: { es: '/cirugia-oral/', en: '/en/oral-surgery/' },
  // High-intent landing pages for specific treatments (children of a speciality).
  invisalign: { es: '/invisalign/', en: '/en/invisalign/' },
  blanqueamiento: { es: '/blanqueamiento-dental/', en: '/en/teeth-whitening/' },
  carillas: { es: '/carillas-dentales/', en: '/en/dental-veneers/' },
  muelas: { es: '/muelas-del-juicio/', en: '/en/wisdom-teeth/' },
  urgencias: { es: '/urgencias-dentales/', en: '/en/emergency-dentist/' },
  limpieza: { es: '/limpieza-dental/', en: '/en/dental-cleaning/' },
  protesis: { es: '/protesis-dental/', en: '/en/dentures/' },
  ortodonciaInfantil: { es: '/ortodoncia-infantil/', en: '/en/childrens-orthodontics/' },
  ferula: { es: '/ferula-de-descarga/', en: '/en/night-guard-bruxism/' },
  // One profile page per dentist (who signs the treatment pages and reviews the guides).
  drAlvaro: { es: '/nuestro-equipo/alvaro-oteo-zaccagnini/', en: '/en/our-team/alvaro-oteo-zaccagnini/' },
  drMarta: { es: '/nuestro-equipo/marta-oteo-zaccagnini/', en: '/en/our-team/marta-oteo-zaccagnini/' },
  drBeatriz: { es: '/nuestro-equipo/beatriz-oteo-zaccagnini/', en: '/en/our-team/beatriz-oteo-zaccagnini/' },
  // Patient guides: answers to common questions, each signed off by a dentist (see data/guideStatus.ts).
  guides: { es: '/guias/', en: '/en/guides/' },
  gImplante: { es: '/guias/cuanto-dura-un-implante-dental/', en: '/en/guides/how-long-do-dental-implants-last/' },
  gInvisalign: { es: '/guias/invisalign-o-brackets/', en: '/en/guides/invisalign-or-braces/' },
  gEndodoncia: { es: '/guias/duele-una-endodoncia/', en: '/en/guides/does-a-root-canal-hurt/' },
  gNinos: { es: '/guias/primera-visita-al-dentista-ninos/', en: '/en/guides/childs-first-dental-visit/' },
  gEncias: { es: '/guias/por-que-sangran-las-encias/', en: '/en/guides/bleeding-gums/' },
  gMuelas: { es: '/guias/hay-que-quitar-las-muelas-del-juicio/', en: '/en/guides/should-wisdom-teeth-be-removed/' },
  legal: { es: '/aviso-legal/', en: '/en/legal-notice/' },
  privacy: { es: '/politica-de-privacidad/', en: '/en/privacy-policy/' },
  cookies: { es: '/politica-de-cookies/', en: '/en/cookie-policy/' },
  // Review request: short link for the QR code (redirects to Google) and a printable card.
  review: { es: '/opinion/', en: '/en/review/' },
  reviewCard: { es: '/opinion/tarjeta/', en: '/en/review/card/' },
  // Local landing pages: the hub and one page per town or district the clinic serves.
  areas: { es: '/dentista-zona-sur-madrid/', en: '/en/dentist-south-west-madrid/' },
  valderas: { es: '/dentista-san-jose-de-valderas/', en: '/en/dentist-san-jose-de-valderas/' },
  alcorcon: { es: '/dentista-alcorcon/', en: '/en/dentist-alcorcon/' },
  aluche: { es: '/dentista-aluche/', en: '/en/dentist-aluche/' },
  leganes: { es: '/dentista-leganes/', en: '/en/dentist-leganes/' },
  villaviciosa: { es: '/dentista-villaviciosa-de-odon/', en: '/en/dentist-villaviciosa-de-odon/' },
  mostoles: { es: '/dentista-mostoles/', en: '/en/dentist-mostoles/' },
  boadilla: { es: '/dentista-boadilla-del-monte/', en: '/en/dentist-boadilla-del-monte/' },
  fuenlabrada: { es: '/dentista-fuenlabrada/', en: '/en/dentist-fuenlabrada/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof ROUTES;

export type GuideKey = keyof typeof GUIDE_STATUS;
export const GUIDE_KEYS = Object.keys(GUIDE_STATUS) as GuideKey[];
/** Guides a dentist has signed off: the only ones linked, indexed and listed in the sitemap. */
export const LIVE_GUIDES = GUIDE_KEYS.filter((k) => GUIDE_STATUS[k].status === 'published');

/**
 * Kept out of the index and the sitemap: legal pages (thin content), the review
 * shortcuts, guide drafts awaiting a dentist's review and, while no guide is
 * live yet, the guides index itself.
 */
export const NOINDEX_ROUTES: RouteKey[] = [
  'legal',
  'privacy',
  'cookies',
  'review',
  'reviewCard',
  ...GUIDE_KEYS.filter((k) => !LIVE_GUIDES.includes(k)),
  ...(LIVE_GUIDES.length ? [] : (['guides'] as const)),
];

export type TreatmentKey =
  | 'ortodoncia'
  | 'implantes'
  | 'odontopediatria'
  | 'endodoncia'
  | 'estetica'
  | 'rehabilitacion'
  | 'periodoncia'
  | 'cirugia';

/** Treatments in menu order, with the translation keys used to label them. */
export const TREATMENTS: { key: TreatmentKey; label: string; desc: string }[] = [
  { key: 'implantes', label: 'nav.treatments.implantes', desc: 'treatments.implantes.desc' },
  { key: 'ortodoncia', label: 'nav.treatments.ortodoncia', desc: 'treatments.ortodoncia.desc' },
  { key: 'estetica', label: 'nav.treatments.estetica', desc: 'treatments.estetica.desc' },
  { key: 'endodoncia', label: 'nav.treatments.endodoncia', desc: 'treatments.endodoncia.desc' },
  { key: 'odontopediatria', label: 'nav.treatments.odontopediatria', desc: 'treatments.odontopediatria.desc' },
  { key: 'periodoncia', label: 'nav.treatments.periodoncia', desc: 'treatments.periodoncia.desc' },
  { key: 'rehabilitacion', label: 'nav.treatments.rehabilitacion', desc: 'treatments.rehabilitacion.desc' },
  { key: 'cirugia', label: 'nav.treatments.cirugia', desc: 'treatments.cirugia.desc' },
];

/**
 * Hand-picked "related treatments" for internal linking: each treatment
 * links to the ones a patient is most likely to need next.
 */
export const RELATED: Record<TreatmentKey, TreatmentKey[]> = {
  implantes: ['cirugia', 'rehabilitacion', 'periodoncia'],
  ortodoncia: ['estetica', 'odontopediatria', 'periodoncia'],
  estetica: ['ortodoncia', 'rehabilitacion', 'periodoncia'],
  endodoncia: ['rehabilitacion', 'cirugia', 'implantes'],
  odontopediatria: ['ortodoncia', 'endodoncia', 'periodoncia'],
  periodoncia: ['implantes', 'cirugia', 'estetica'],
  rehabilitacion: ['implantes', 'estetica', 'periodoncia'],
  cirugia: ['implantes', 'periodoncia', 'rehabilitacion'],
};

export type FocusKey =
  | 'invisalign'
  | 'blanqueamiento'
  | 'carillas'
  | 'muelas'
  | 'urgencias'
  | 'limpieza'
  | 'protesis'
  | 'ortodonciaInfantil'
  | 'ferula';

/**
 * Focused landing pages for the most searched treatments. Each one hangs from
 * its speciality (breadcrumbs, menus, related links); emergencies hang from the
 * treatments index.
 */
export const FOCUS: { key: FocusKey; parent: TreatmentKey | null; label: string }[] = [
  { key: 'invisalign', parent: 'ortodoncia', label: 'nav.focus.invisalign' },
  { key: 'blanqueamiento', parent: 'estetica', label: 'nav.focus.blanqueamiento' },
  { key: 'carillas', parent: 'estetica', label: 'nav.focus.carillas' },
  { key: 'muelas', parent: 'cirugia', label: 'nav.focus.muelas' },
  { key: 'limpieza', parent: 'periodoncia', label: 'nav.focus.limpieza' },
  { key: 'ortodonciaInfantil', parent: 'ortodoncia', label: 'nav.focus.ortodonciaInfantil' },
  { key: 'protesis', parent: 'rehabilitacion', label: 'nav.focus.protesis' },
  { key: 'ferula', parent: 'rehabilitacion', label: 'nav.focus.ferula' },
  { key: 'urgencias', parent: null, label: 'nav.focus.urgencias' },
];

/** Dentists with their own profile page. */
export const DOCTOR_ROUTES = { alvaro: 'drAlvaro', marta: 'drMarta', beatriz: 'drBeatriz' } as const satisfies Record<string, RouteKey>;

export type TownKey = 'valderas' | 'alcorcon' | 'aluche' | 'leganes' | 'villaviciosa' | 'mostoles' | 'boadilla' | 'fuenlabrada';

/** Towns with their own landing page, ordered by distance to the clinic. */
export const TOWN_KEYS: TownKey[] = ['valderas', 'alcorcon', 'aluche', 'leganes', 'villaviciosa', 'mostoles', 'boadilla', 'fuenlabrada'];

export const HTML_LANG: Record<Lang, string> = { es: 'es-ES', en: 'en-GB' };
export const OG_LOCALE: Record<Lang, string> = { es: 'es_ES', en: 'en_GB' };

const withSlash = (p: string) => (p.endsWith('/') ? p : `${p}/`);

/** URL of a page in a given language. */
export const pathFor = (key: RouteKey, lang: Lang | string): string =>
  ROUTES[key][(lang in languages ? lang : defaultLang) as Lang];

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

/** Finds which page a pathname belongs to (in any language). */
export const routeKeyFromPath = (pathname: string): RouteKey | undefined => {
  const normalized = withSlash(pathname);
  return (Object.keys(ROUTES) as RouteKey[]).find((key) =>
    LANGS.some((lang) => ROUTES[key][lang] === normalized),
  );
};

/** hreflang alternates for a pathname, or undefined if the page is not in the map. */
export const alternatesFor = (pathname: string) => {
  const key = routeKeyFromPath(pathname);
  if (!key) return undefined;
  return LANGS.map((lang) => ({ lang, href: absoluteUrl(ROUTES[key][lang]) }));
};
