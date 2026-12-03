/**
 * Publication status of the patient guides (/guias/).
 *
 * - `draft`: the page is built (so it can be read at its URL) but it is
 *   `noindex`, left out of the sitemap, llms.txt and every menu or link, and
 *   shows a "draft" notice.
 * - `published`: indexed, in the sitemap and linked from the guides index,
 *   the footer, the doctor's profile and the related treatment pages.
 *
 * `doctor` is the dentist in charge of the topic. The page says "Treatment
 * led by …" until that dentist has actually reviewed the text; then add the
 * date and it says "Reviewed by …" (and carries `reviewedBy`/`lastReviewed`):
 *
 *   gImplante: { status: 'published', doctor: 'alvaro', reviewedOn: '2027-01-15' },
 *
 * No imports here: astro.config.mjs reads this file (via routes.ts) to build the sitemap.
 */
type Doctor = 'alvaro' | 'marta' | 'beatriz';
type Status = { status: 'draft' | 'published'; doctor: Doctor; reviewedOn?: string };

const guides = {
  gImplante: { status: 'published', doctor: 'alvaro' },
  gInvisalign: { status: 'published', doctor: 'marta' },
  gEndodoncia: { status: 'published', doctor: 'beatriz' },
  gNinos: { status: 'published', doctor: 'marta' },
  gEncias: { status: 'published', doctor: 'alvaro' },
  gMuelas: { status: 'published', doctor: 'alvaro' },
} satisfies Record<string, Status>;

export const GUIDE_STATUS: Record<keyof typeof guides, Status> = guides;
