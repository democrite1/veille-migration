/**
 * French spacing (lot 13, G34): a no-break space inside « » and before
 * : ; ! ?, so that none of these marks ends up alone at the start or the end
 * of a line, and between the groups of a long number (2 412 communes). The
 * data files and messages keep the ordinary spaces an editor types; the
 * change is made once, where the site reads them (lib/queries, i18n/request).
 */
export function typeset(text: string, locale: string): string {
  if (locale !== 'fr') return text;
  return text
    .replace(/« /g, '«\u00A0')
    .replace(/ (?=[»:;!?])/g, '\u00A0')
    .replace(/(?<![\d.,])(\d{1,3}) (?=\d{3}(?!\d))/g, '$1\u00A0');
}

/** The same for every text inside `value`; addresses, codes and dates hold none of these patterns. */
export function typesetAll<T>(value: T, locale: string): T {
  if (locale !== 'fr') return value;
  if (typeof value === 'string') return typeset(value, locale) as T;
  if (Array.isArray(value)) return value.map((v) => typesetAll(v, locale)) as T;
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, typesetAll(v, locale)])) as T;
  return value;
}
