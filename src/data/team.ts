import type { TranslationKey } from '../i18n/utils';
import { DOCTOR_ROUTES, ROUTES, SITE_URL, pathFor } from '../i18n/routes';

export type TeamMember = {
  /** Stable id, used to find a member from a page (e.g. the orthodontist). */
  id: 'alvaro' | 'marta' | 'beatriz' | 'monica';
  name: string;
  role: TranslationKey;
  image: string;
  /** Dentists are listed as `Person` entities in structured data. */
  doctor?: boolean;
  /** Degrees and masters, as published by the clinic. Translation keys. */
  credentials?: TranslationKey[];
  /** Personal motto, as published by the clinic. Translation key. */
  quote?: TranslationKey;
};

export const TEAM: TeamMember[] = [
  {
    id: 'alvaro',
    name: 'Dr. Álvaro Oteo Zaccagnini',
    role: 'role.alvaro',
    image: '/img/equipo/alvaro-oteo-zaccagnini.jpg',
    doctor: true,
    credentials: ['cred.alvaro.1', 'cred.alvaro.2', 'cred.alvaro.3', 'cred.alvaro.4'],
    quote: 'quote.alvaro',
  },
  {
    id: 'marta',
    name: 'Dra. Marta Oteo Zaccagnini',
    role: 'role.marta',
    image: '/img/equipo/marta-oteo-zaccagnini.jpg',
    doctor: true,
    credentials: ['cred.marta.1', 'cred.marta.2', 'cred.marta.3'],
    quote: 'quote.marta',
  },
  {
    id: 'beatriz',
    name: 'Dra. Beatriz Oteo Zaccagnini',
    role: 'role.beatriz',
    image: '/img/equipo/beatriz-oteo-zaccagnini.jpg',
    doctor: true,
    credentials: ['cred.beatriz.1', 'cred.beatriz.2', 'cred.beatriz.3'],
    quote: 'quote.beatriz',
  },
  {
    id: 'monica',
    name: 'Mónica López Jurado',
    role: 'role.monica',
    image: '/img/equipo/monica-lopez-jurado.jpg',
  },
];

export const member = (id: TeamMember['id']) => TEAM.find((m) => m.id === id)!;

/** Name with the title in the page language: "Dra. Marta…" in Spanish, "Dr Marta…" in British English. */
export const displayName = (m: TeamMember, lang: string) => (lang === 'en' ? m.name.replace(/^Dra?\. /, 'Dr ') : m.name);

/** URL-safe anchor of a member on the team page ("alvaro-oteo-zaccagnini"). */
export const memberSlug = (m: TeamMember) =>
  m.name
    .replace(/^Dra?\.\s*/, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export type DoctorId = keyof typeof DOCTOR_ROUTES;
export const isDoctorId = (id: TeamMember['id']): id is DoctorId => id in DOCTOR_ROUTES;

/** Profile page of a dentist in the page language. */
export const profileUrl = (id: DoctorId, lang: string) => pathFor(DOCTOR_ROUTES[id], lang);

/**
 * Canonical structured-data id of a dentist, the same in both languages, so
 * every page refers to one entity: the Spanish profile page.
 */
export const personId = (id: DoctorId) => `${SITE_URL}${ROUTES[DOCTOR_ROUTES[id]].es}#person`;
