import { useFormatter, useLocale } from 'next-intl';
import { isoDay } from './freshness';

/** A date standing alone in a sentence, not inside an address or identifier. */
const LOOSE_ISO_DATE = /(^|[\s(«])(\d{4}-\d{2}-\d{2})(?=$|[\s).,;:»])/g;
const PERCENT = /(\d)[ \u00A0\u202F]?%/g;

/**
 * Typography for data prose (lot 4, F6), applied when a text is shown so the
 * data files, and the English pairs keyed on their exact French wording, stay
 * as they are:
 * - an ISO date standing alone ("inaccessible le 2026-10-20") is written out
 *   in full in the reader's language, like every other date on the page;
 *   dates inside an address or identifier (".../2026-03-23/...",
 *   "legge:2024-02-21;14") are left alone;
 * - the percent sign follows the language: no-break space in French
 *   ("0,75 %"), none in English ("9.60%"), as Intl prints computed figures.
 */
export function useProse(): (text: string) => string {
  const format = useFormatter();
  const locale = useLocale();
  const percent = locale === 'fr' ? '$1\u00A0%' : '$1%';
  return (text) =>
    text
      .replace(LOOSE_ISO_DATE, (_, before: string, d: string) => before + format.dateTime(isoDay(d), { dateStyle: 'long' }))
      .replace(PERCENT, percent);
}
