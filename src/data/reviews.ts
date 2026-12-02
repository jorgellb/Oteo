/**
 * Google reviews. Two jobs:
 *  1. Ask for reviews: /opinion/ (the QR code in reception points there)
 *     sends the patient straight to the review form.
 *  2. Show reviews on the site: FEATURED_REVIEWS is filled by hand with real
 *     Google reviews the clinic chooses (copy them exactly, first name and
 *     initial only). While it is empty the site shows a call to action instead.
 *
 * Replace WRITE_REVIEW_URL with the short link from Google Business Profile →
 * "Ask for reviews" / "Pedir reseñas" (https://g.page/r/…/review): it opens
 * the review form directly. The current value opens the clinic's Google profile.
 */
import type { TreatmentKey } from '../i18n/routes';

export const GOOGLE_PROFILE_URL = 'https://share.google/W9SgoyyvZozlRe4MP';
export const WRITE_REVIEW_URL = 'https://share.google/W9SgoyyvZozlRe4MP';

/** Rating and number of reviews as shown on Google. Update by hand, or leave null to hide. */
export const REVIEW_SUMMARY: { rating: number; count: number; checked: string } | null = null;

export type FeaturedReview = {
  /** First name and initial, as it appears on Google ("María G."). */
  author: string;
  /** Exact text of the review, in its original language. */
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Month of the review, "2026-11". */
  date: string;
  treatment?: TreatmentKey;
};

export const FEATURED_REVIEWS: FeaturedReview[] = [];
