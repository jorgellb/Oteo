/**
 * Publication status of the patient guides (/guias/). The texts are health
 * advice, so a dentist must read and approve each one before it goes live.
 *
 * While a guide is a `draft`, its page is built (so the doctors can review it
 * at its URL) but it is `noindex`, left out of the sitemap, llms.txt and every
 * menu or link, and shows a "draft" notice. To publish one after the review:
 *
 *   gImplante: { status: 'published', reviewedBy: 'alvaro', reviewedOn: '2027-01-15' },
 *
 * The page then says "Revisado por …" with that date, and appears in the
 * guides index, the footer and the related treatment pages.
 *
 * No imports here: astro.config.mjs reads this file (via routes.ts) to build the sitemap.
 */
type Reviewer = 'alvaro' | 'marta' | 'beatriz';
type Status = { status: 'draft' | 'published'; reviewedBy: Reviewer; reviewedOn?: string };

const guides = {
  gImplante: { status: 'draft', reviewedBy: 'alvaro' },
  gInvisalign: { status: 'draft', reviewedBy: 'marta' },
  gEndodoncia: { status: 'draft', reviewedBy: 'beatriz' },
  gNinos: { status: 'draft', reviewedBy: 'marta' },
  gEncias: { status: 'draft', reviewedBy: 'alvaro' },
  gMuelas: { status: 'draft', reviewedBy: 'alvaro' },
} satisfies Record<string, Status>;

export const GUIDE_STATUS: Record<keyof typeof guides, Status> = guides;
