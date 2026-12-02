/** A wide photo for the panorama strip (and its lightbox). */
export type PanoramaItem = {
  /** JPG fallback. */
  src: string;
  /** WebP candidates for `srcset`. */
  webp: { src: string; w: number }[];
  /** Large image for the lightbox. */
  large: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};
