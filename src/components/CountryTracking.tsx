import type { ReactNode } from 'react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import type { Election, Legislation, NewsItem, Party } from '@/data/types';
import { Link } from '@/i18n/navigation';
import { electionPath, isoDay } from '@/lib/freshness';
import { LINE_BG, lineOf } from '@/lib/lines';

/** What the site follows in one country. */
export interface CountryEntries {
  parties: Party[];
  elections: Election[];
  laws: Legislation[];
  news: NewsItem[];
}

const LINK = 'underline decoration-line underline-offset-2 hover:text-accent hover:decoration-accent';

function Group({ title, more, children }: { title: string; more?: ReactNode; children: ReactNode }) {
  return (
    <div>
      <h3 className="smallcaps border-b border-ink pb-1 text-muted">{title}</h3>
      <ul className="m-0 list-none p-0">{children}</ul>
      {more ? <p className="mt-2 text-sm">{more}</p> : null}
    </div>
  );
}

function Row({ link, children }: { link: ReactNode; children: ReactNode }) {
  return (
    <li className="border-b border-line py-2 sm:flex sm:items-baseline sm:justify-between sm:gap-6">
      <span className="min-w-0 [overflow-wrap:anywhere]">{link}</span>
      <span className="block shrink-0 text-sm text-muted">{children}</span>
    </li>
  );
}

/**
 * End of a party profile (lot 13, G41): the country's other parties, its next
 * and latest elections, its laws and its news. A profile led nowhere but back
 * to the directory.
 */
export default function CountryTracking({ code, entries }: { code: string; entries: CountryEntries }) {
  const t = useTranslations('parties');
  const tn = useTranslations('nav');
  const te = useTranslations('elections');
  const tl = useTranslations('legislation');
  const format = useFormatter();
  const locale = useLocale();
  const { parties, elections, laws, news } = entries;
  const statusLabel = { pouvoir: t('badge.power'), opposition: t('badge.opposition'), 'extra-parlementaire': t('badge.extra') };
  const day = (d: string) => <time dateTime={d}>{format.dateTime(isoDay(d), { dateStyle: 'medium' })}</time>;
  // Plain links to an entry of a list: the browser then marks the one it lands on (:target).
  const entry = (path: string, title: string) => (
    <a href={`/${locale}${path}`} className={LINK}>
      {title}
    </a>
  );
  // The next elections first, soonest first, then the latest results.
  const upcoming = elections.filter((e) => e.status === 'a_venir').sort((a, b) => a.date.localeCompare(b.date));
  const known = elections.filter((e) => e.status !== 'a_venir');
  const shown = [...upcoming.slice(0, 3), ...known].slice(0, 5);

  return (
    <div className="space-y-7">
      <p className="text-sm text-muted">{t('countryIntro')}</p>
      {parties.length ? (
        <Group title={t('otherParties')}>
          {parties.map((p) => (
            <Row
              key={p.slug}
              link={
                <Link href={`/partis/${p.slug}`} className={LINK}>
                  {p.name}
                </Link>
              }
            >
              <span aria-hidden="true" className={`badge-swatch mr-1.5 ${LINE_BG[lineOf(p.intention)]}`} />
              {t(`badge.${lineOf(p.intention)}`)} · {statusLabel[p.electoralStatus]}
            </Row>
          ))}
        </Group>
      ) : null}
      {shown.length ? (
        <Group
          title={tn('elections')}
          more={
            shown.length < elections.length ? (
              <Link href={{ pathname: '/elections', query: { country: code }, hash: 'h-list' }} className="link">
                {t('allElections', { count: elections.length })}
              </Link>
            ) : null
          }
        >
          {shown.map((e) => (
            <Row key={e.id} link={entry(electionPath(e), e.scopeName)}>
              {day(e.date)}
              {e.status === 'a_venir' ? ` · ${te('statusUpcoming').toLowerCase()}` : ''}
            </Row>
          ))}
        </Group>
      ) : null}
      {laws.length ? (
        <Group title={tn('legislation')}>
          {laws.map((l) => (
            <Row key={l.id} link={entry(`/legislation#${l.id}`, l.title)}>
              {day(l.date)} · {tl(`status.${l.status}`).toLowerCase()}
            </Row>
          ))}
        </Group>
      ) : null}
      {news.length ? (
        <Group title={tn('news')}>
          {news.map((n) => (
            <Row key={n.id} link={entry(`/actualites#${n.id}`, n.title)}>
              {day(n.date)}
            </Row>
          ))}
        </Group>
      ) : null}
    </div>
  );
}
