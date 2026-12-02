/**
 * Contact details of the clinic, in one place. Every component and page reads
 * them from here, so a change of phone, e-mail or opening hours is one edit.
 * Source: oteodental.com (December 2026).
 */
export const CLINIC_INFO = {
  name: 'Oteo Dental',
  legalName: 'Clínica Oteo Dental · Álvaro Oteo Zaccagnini',
  phone: '916 11 09 14',
  phoneHref: 'tel:+34916110914',
  phoneE164: '+34916110914',
  email: 'info@oteodental.com',
  emailHref: 'mailto:info@oteodental.com',
  street: 'Calle Betanzos 6, Local A',
  postalCode: '28925',
  city: 'Alcorcón',
  region: 'Madrid',
  neighbourhood: 'San José de Valderas',
  /** One-line address. */
  address: 'Calle Betanzos 6, Local A · 28925 Alcorcón, Madrid',
  mapsDirections: 'https://www.google.com/maps/dir/?api=1&destination=Oteo+Dental+Calle+Betanzos+6+28925+Alcorc%C3%B3n',
  mapsSearch: 'https://www.google.com/maps/search/?api=1&query=Oteo+Dental+Calle+Betanzos+6+28925+Alcorc%C3%B3n',
  /** OpenStreetMap embed (no cookies), centred on Calle Betanzos. */
  mapEmbed:
    'https://www.openstreetmap.org/export/embed.html?bbox=-3.8195%2C40.3520%2C-3.8025%2C40.3595&layer=mapnik&marker=40.35575%2C-3.81095',
  foundedYearsAgo: 35,
} as const;

/** Opening hours. Days are 1 = Monday … 7 = Sunday (ISO). */
export const OPENING_HOURS: { days: number[]; opens: string; closes: string }[] = [
  { days: [1, 2, 3, 4], opens: '10:00', closes: '20:30' },
  { days: [5], opens: '10:00', closes: '18:30' },
];

/** Hours for a given ISO weekday, or undefined when closed. */
export const hoursFor = (isoDay: number) => OPENING_HOURS.find((h) => h.days.includes(isoDay));
