import type { ReactNode } from 'react';
import { useFormatter, useLocale } from 'next-intl';
import { isoDay } from './freshness';

/** A date standing alone in a sentence, not inside an address or identifier. */
const LOOSE_ISO_DATE = /(^|[\s(«])(\d{4}-\d{2}-\d{2})(?=$|[\s).,;:»])/g;
const PERCENT = /(\d)[ \u00A0\u202F]?%/g;
const ADDRESS = /https?:\/\/[^\s«»]+/g;

/**
 * The address alone, without the punctuation of the sentence around it. A
 * closing bracket stays when the address opened it (".../Revival_(Bulgaria)").
 */
function trimAddress(raw: string): string {
  const count = (s: string, c: string) => s.split(c).length - 1;
  let url = raw;
  while (/[.,;:!?'"]$/.test(url) || (url.endsWith(')') && count(url, ')') > count(url, '('))) url = url.slice(0, -1);
  return url;
}

/**
 * Typography for data prose (lot 4, F6), applied when a text is shown so the
 * data files, and the English pairs keyed on their exact French wording, stay
 * as they are:
 * - an address written in the text becomes a link named after its site
 *   ("en.wikipedia.org"), as a raw address takes two lines and cannot be
 *   clicked (lot 13, G33);
 * - an ISO date standing alone ("inaccessible le 2026-10-20") is written out
 *   in full in the reader's language, like every other date on the page;
 *   dates inside an address or identifier (".../2026-03-23/...",
 *   "legge:2024-02-21;14") are left alone;
 * - the percent sign follows the language: no-break space in French
 *   ("0,75 %"), none in English ("9.60%"), as Intl prints computed figures.
 */
export function useProse(): (text: string) => ReactNode {
  const format = useFormatter();
  const locale = useLocale();
  const percent = locale === 'fr' ? '$1\u00A0%' : '$1%';
  const words = (text: string) =>
    text
      .replace(LOOSE_ISO_DATE, (_, before: string, d: string) => before + format.dateTime(isoDay(d), { dateStyle: 'long' }))
      .replace(PERCENT, percent);

  return (text) => {
    const parts: ReactNode[] = [];
    let at = 0;
    for (const m of text.matchAll(ADDRESS)) {
      const url = trimAddress(m[0]);
      parts.push(
        words(text.slice(at, m.index)),
        <a key={m.index} href={url} title={url} target="_blank" rel="nofollow noopener noreferrer" className="underline decoration-line underline-offset-2 hover:text-accent">
          {new URL(url).hostname.replace(/^www\./, '')}
        </a>,
      );
      at = m.index + url.length;
    }
    return parts.length ? [...parts, words(text.slice(at))] : words(text);
  };
}
