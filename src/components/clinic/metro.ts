/** Metro de Madrid line colours (close to the official palette), for line badges. */
export const LINE_COLORS: Record<string, string> = { L10: '#1d4f9c', L12: '#a29a1c' };
/** Text on each line colour: dark on the light olive of L12 so the badge stays readable (WCAG AA). */
export const LINE_TEXT: Record<string, string> = { L10: '#FFFFFF', L12: '#1D2125' };

/** Rough walking time in minutes for a straight-line distance (streets add ~25 %). */
export { walkMinutes } from '../../data/towns';
