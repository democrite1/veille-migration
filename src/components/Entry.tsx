import type { ReactNode } from 'react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { parties } from '@/data/parties';
import { Link } from '@/i18n/navigation';
import { isoDay } from '@/lib/freshness';
import { countryName } from '@/lib/scope';
import FlagIcon from './FlagIcon';

/**
 * One dated entry of a list (elections, laws, news, corrections): the date on
 * the left, with what goes under it, the text in a column of readable width,
 * its sources in the margin; one above the other on a phone (lot 13, G35:
 * laws and news ran to some 165 characters a line on a wide screen). `id` is
 * the address other pages link to; the entry reached that way is marked.
 */
export default function Entry({
  id,
  date,
  under,
  notes,
  children,
}: {
  id: string;
  date: string;
  under?: ReactNode;
  notes?: ReactNode;
  children: ReactNode;
}) {
  const format = useFormatter();
  return (
    <li id={id} className="entry">
      <div className="flex flex-wrap items-baseline gap-x-4 lg:block">
        <p>
          <time dateTime={date}>{format.dateTime(isoDay(date), { dateStyle: 'medium' })}</time>
        </p>
        {under}
      </div>
      <div className="min-w-0 max-w-measure">{children}</div>
      {notes ? <div className="atlas-notes self-start lg:border-t-0 lg:pt-0">{notes}</div> : null}
    </li>
  );
}

const WITH_PARTIES = new Set<string>(parties.map((p) => p.countryCode));

/**
 * Flag and name of the countries an entry is about, for the line under its
 * date. The name opens the country's parties, when the site follows any.
 */
export function EntryCountries({ codes }: { codes: readonly string[] }) {
  const t = useTranslations('parties');
  const locale = useLocale();
  return codes.map((code) => (
    <p key={code} className="smallcaps flex items-center gap-1.5 text-muted">
      <FlagIcon countryCode={code} className="h-3 w-auto" />
      {WITH_PARTIES.has(code) ? (
        <Link
          href={{ pathname: '/partis', query: { country: code } }}
          title={t('ofCountry', { country: countryName(code, locale) })}
          className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
        >
          {countryName(code, locale)}
        </Link>
      ) : (
        countryName(code, locale)
      )}
    </p>
  ));
}
