/**
 * Who is in charge of each treatment page, and the editorial dates shown on
 * the site and in structured data (E-E-A-T for health content).
 *
 * MEDICAL_REVIEW: the texts were written for the clinic's new website. Once
 * the dentists have read and approved them, set `done: true` and the review
 * date: pages will then say "Revisado por …" and carry `reviewedBy` /
 * `lastReviewed`. Until then they only state who is in charge of the
 * treatment, which is true.
 */
import type { RouteKey } from '../i18n/routes';
import { personId, type DoctorId } from './team';

/** Last substantive content update (ISO date). Update it when you change texts. */
export const CONTENT_UPDATED = '2026-12-02';

export const MEDICAL_REVIEW: { done: boolean; date: string } = { done: false, date: '' };

type Id = DoctorId;
export const SPECIALISTS: Partial<Record<RouteKey, Id[]>> = {
  implantes: ['alvaro', 'beatriz'],
  ortodoncia: ['marta'],
  invisalign: ['marta'],
  estetica: ['alvaro'],
  blanqueamiento: ['alvaro'],
  carillas: ['alvaro'],
  endodoncia: ['beatriz'],
  periodoncia: ['alvaro'],
  rehabilitacion: ['beatriz'],
  cirugia: ['alvaro'],
  muelas: ['alvaro'],
  urgencias: ['beatriz', 'alvaro'],
  odontopediatria: ['marta', 'beatriz', 'alvaro'],
  limpieza: ['alvaro'],
  ortodonciaInfantil: ['marta'],
  protesis: ['beatriz'],
  ferula: ['beatriz'],
};

/** Structured-data fragment for a MedicalWebPage: review data only once it really happened. */
export const reviewSchema = (key: RouteKey) => {
  const ids = SPECIALISTS[key] ?? [];
  return {
    dateModified: CONTENT_UPDATED,
    ...(MEDICAL_REVIEW.done && ids.length
      ? { reviewedBy: ids.map((id) => ({ '@id': personId(id) })), lastReviewed: MEDICAL_REVIEW.date }
      : {}),
  };
};
