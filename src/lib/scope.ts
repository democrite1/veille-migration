/**
 * Countries in scope (decision 5 of the October 2026 audit): pluralist
 * democracies where parties or governments pursue policies to reduce
 * immigration. The criterion is political, not geographic, which is what
 * brings in Japan; a country meeting it can be added here.
 */
export const EU27 = [
  'AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'HU',
  'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK',
] as const;
export const SCOPE: readonly string[] = [...EU27, 'GB', 'NO', 'CH', 'IS', 'US', 'CA', 'AU', 'NZ', 'AR', 'JP'];

/**
 * Countries of a list, each with the number of entries it keeps, for the
 * filter above it. The one being read stays on offer even when it has none.
 */
export function countByCountry(codes: readonly string[], current?: string): { code: string; count: number }[] {
  const counts = new Map<string, number>(current ? [[current, 0]] : []);
  for (const code of codes) counts.set(code, (counts.get(code) ?? 0) + 1);
  return [...counts].map(([code, count]) => ({ code, count }));
}

/** Country name in the reader's language, from the ISO code. */
export function countryName(code: string, locale: string): string {
  return new Intl.DisplayNames([locale], { type: 'region' }).of(code) ?? code;
}
