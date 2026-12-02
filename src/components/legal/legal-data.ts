/**
 * Identification data used by the legal pages (legal notice, privacy and
 * cookie policies), as published by the clinic on oteodental.com.
 * Address, phone and e-mail come from `CLINIC_INFO` (src/data/clinic.ts).
 */
export const HOLDER = {
  /** Natural person who owns the website and is the data controller. */
  name: 'Álvaro Oteo Zaccagnini',
  /** Trade name. */
  tradeName: 'Clínica Oteo Dental',
  nif: '50886945C',
} as const;

/** Date of the last review of the legal texts, per language. */
export const LEGAL_UPDATED = { es: 'diciembre de 2026', en: 'December 2026' } as const;

/** Third parties mentioned in the privacy and cookie policies. */
export const LINKS = {
  aepd: 'https://www.aepd.es',
  osmPrivacy: 'https://osmfoundation.org/wiki/Privacy_Policy',
  resendPrivacy: 'https://resend.com/legal/privacy-policy',
  cloudflarePrivacy: 'https://www.cloudflare.com/privacypolicy/',
} as const;
