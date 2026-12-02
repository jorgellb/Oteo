/** Metro de Madrid line colours (close to the official palette), for line badges. */
export const LINE_COLORS: Record<string, string> = { L10: '#1d4f9c', L12: '#a29a1c' };

/** Rough walking time in minutes for a straight-line distance (streets add ~25 %). */
export const walkMinutes = (metres: number) => Math.max(1, Math.round((metres * 1.25) / 80));
