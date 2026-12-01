import { SCOPE } from './scope';

/**
 * Tile positions of the home page cartogram: one square per country in scope,
 * placed by its approximate position ([column, row], 1-based). Europe sits on
 * an 8-column grid; the countries outside Europe on one row below it.
 */
export const EUROPE_TILES: Record<string, [number, number]> = {
  IS: [1, 1], NO: [5, 1], SE: [6, 1], FI: [7, 1],
  IE: [1, 2], GB: [2, 2], DK: [5, 2], EE: [7, 2],
  NL: [3, 3], DE: [4, 3], PL: [5, 3], LT: [6, 3], LV: [7, 3],
  FR: [2, 4], BE: [3, 4], LU: [4, 4], CZ: [5, 4], SK: [6, 4],
  PT: [1, 5], ES: [2, 5], CH: [3, 5], AT: [4, 5], HU: [5, 5], RO: [6, 5],
  IT: [3, 6], SI: [4, 6], HR: [5, 6], BG: [6, 6],
  MT: [3, 7], GR: [6, 7], CY: [8, 7],
};

export const OUTSIDE_TILES: Record<string, [number, number]> = {
  US: [1, 1], CA: [2, 1], AR: [3, 1], JP: [6, 1], AU: [7, 1], NZ: [8, 1],
};

/** Every country in scope must have a tile (checked by the audit). */
export const missingTiles = () => SCOPE.filter((c) => !EUROPE_TILES[c] && !OUTSIDE_TILES[c]);
