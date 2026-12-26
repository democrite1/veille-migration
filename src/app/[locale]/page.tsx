import { useFormatter, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import { parties } from '@/data/parties';
import type { Election } from '@/data/types';
import { getElections } from '@/lib/queries';
import { legislation } from '@/data/legislation';
import { SOURCE_KINDS, sourceBreakdown } from '@/lib/sourceStats';
import { CONTENT_UPDATED, isoDay, isShownElection, monthStart, UPCOMING_UNTIL } from '@/lib/freshness';
import PageHeader from '@/components/PageHeader';
import SearchIcon from '@/components/SearchIcon';
import Cartogram from '@/components/Cartogram';
import { DotKey, WindowTimeline } from '@/components/ElectionTimeline';
import { ActionStatusBadge, IntentionBadge } from '@/components/ClassificationBadges';
import { LINE_BG } from '@/lib/lines';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata({ locale, path: '' });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomePageInner elections={await getElections(locale)} />;
}

// Every figure on this page is counted from src/data at build time.
function HomePageInner({ elections }: { elections: Election[] }) {
  const t = useTranslations('home');
  const tm = useTranslations('methodology');
  const ts = useTranslations('search');
  const format = useFormatter();

  const perCountry: Record<string, number> = {};
  for (const p of parties) perCountry[p.countryCode] = (perCountry[p.countryCode] ?? 0) + 1;
  const sources = sourceBreakdown();
  // Fig. 2 window: six months back, twelve ahead (lot 5, G4).
  const windowFrom = monthStart(CONTENT_UPDATED, -6);
  const windowTo = UPCOMING_UNTIL;
  const recent = elections.filter((e) => e.date >= windowFrom && e.date <= CONTENT_UPDATED).length;
  const shown = elections.filter(isShownElection).length;
  const coming = elections.filter((e) => e.date > CONTENT_UPDATED && e.date < windowTo).length;
  const count = (f: (p: (typeof parties)[number]) => boolean) => parties.filter(f).length;
  // Each row links to the directory filtered on it (lot 5, G2).
  const rows: [string, number, Record<string, string>, string?][] = [
    [t('rowReduction'), count((p) => p.intention.tag === 'reduction'), { intention: 'reduction' }, LINE_BG.reduction],
    [t('rowRemigration'), count((p) => p.intention.tag === 'remigration'), { intention: 'remigration' }, LINE_BG.remigration],
    [t('rowProgramme'), count((p) => p.actionStatus.tag === 'programme'), { action: 'programme' }],
    [t('rowMeasures'), count((p) => p.actionStatus.tag === 'mesures_concretes'), { action: 'mesures_concretes' }],
    [t('rowRepealed'), count((p) => p.actionStatus.tag === 'mesures_concretes_abrogee'), { action: 'mesures_concretes_abrogee' }],
    [t('rowPower'), count((p) => p.electoralStatus === 'pouvoir'), { status: 'pouvoir' }],
    [t('rowOpposition'), count((p) => p.electoralStatus === 'opposition'), { status: 'opposition' }],
    [t('rowExtra'), count((p) => p.electoralStatus === 'extra-parlementaire'), { status: 'extra-parlementaire' }],
  ];
  const stats: [number, string][] = [
    [parties.length, t('statParties', { count: parties.length })],
    [Object.keys(perCountry).length, t('statCountries', { count: Object.keys(perCountry).length })],
    [shown, t('statElections', { count: shown })],
    [legislation.length, t('statLaws', { count: legislation.length })],
    [sources.total, t('statSources', { count: sources.total })],
  ];
  // Axis of figure 3: up to the first round tick above the longest bar, whatever the shares become.
  const topShare = Math.max(...SOURCE_KINDS.map((k) => sources.counts[k] / sources.total));
  const tickStep = topShare > 0.6 ? 20 : 10;
  const axisMax = Math.ceil((topShare * 100) / tickStep) * tickStep;
  const ticks = Array.from({ length: axisMax / tickStep + 1 }, (_, i) => i * tickStep);

  return (
    <div>
      <PageHeader kicker={t('kicker')} title={t('title')} intro={t('subtitle')}>
        <Link href="/recherche" className="search-link mx-auto mt-6 max-w-[26rem]">
          <SearchIcon className="h-5 w-5" />
          {ts('openLong')}
        </Link>
        <dl className="mt-7 flex flex-wrap justify-center gap-x-10 gap-y-4">
          {stats.map(([n, label]) => (
            <div key={label} className="flex min-w-[6.5rem] flex-col-reverse">
              <dt className="smallcaps text-muted">{label}</dt>
              <dd className="num m-0 font-serif text-[2.4rem] leading-none">{n}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm text-muted">
          {t.rich('updated', { date: () => <time dateTime={CONTENT_UPDATED}>{format.dateTime(isoDay(CONTENT_UPDATED), { dateStyle: 'long' })}</time> })}
        </p>
      </PageHeader>

      <section aria-labelledby="h-scope" className="card">
        <h2 id="h-scope" className="h-section mb-5">{t('scopeTitle')}</h2>
        <div className="flex flex-wrap items-start gap-10">
          <div className="min-w-0 max-w-measure flex-[1_1_22rem] space-y-3">
            <p>{tm('scope.text')}</p>
            <p className="text-muted">{tm('directory.notJudgment')}</p>
            <p>
              <Link href="/methodologie" className="text-accent underline underline-offset-2">
                {t('readMethodology')}
              </Link>
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_20rem]">
            <Cartogram counts={perCountry} />
          </div>
        </div>
      </section>

      <section aria-labelledby="h-calendar" className="card">
        <h2 id="h-calendar" className="h-section mb-2">{t('calendarTitle')}</h2>
        <p className="mb-4 max-w-measure text-muted">{t('calendarIntro', { recent, coming })}</p>
        <figure className="m-0">
          <WindowTimeline elections={elections} today={CONTENT_UPDATED} label={t('timelineLabel', { count: recent + coming })} />
          <div className="legend mt-3">
            <span className="inline-flex items-center gap-1.5">
              <DotKey upcoming={false} />
              {t('legendKnown')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <DotKey upcoming />
              {t('legendUpcoming')}
            </span>
            <span>{t('legendCodes')}</span>
          </div>
          <figcaption className="fig-caption">
            {t('calendarCaption')}{' '}
            <Link href="/elections" className="not-italic text-accent underline underline-offset-2">
              {t('calendarLink')}
            </Link>
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="h-table" className="card">
        <h2 id="h-table" className="h-section mb-5">{t('tableTitle')}</h2>
        <div className="flex flex-wrap gap-10">
          <table className="num min-w-0 flex-[1_1_20rem] border-collapse font-sans">
            <caption className="smallcaps pb-2 text-left text-muted">{t('tableCaption', { count: parties.length })}</caption>
            <tbody className="border-y border-ink">
              {rows.map(([label, n, query, swatch]) => (
                <tr key={label} className="border-t border-line first:border-t-0">
                  <th scope="row" className="py-1.5 text-left font-normal">
                    <Link href={{ pathname: '/partis', query }} className="inline-flex items-center gap-2 underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
                      {swatch ? <span aria-hidden="true" className={`badge-swatch ${swatch}`} /> : null}
                      {label}
                    </Link>
                  </th>
                  <td className="py-1.5 text-right">{n}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <figure className="m-0 min-w-0 flex-[1_1_22rem]">
            <p className="smallcaps mb-2 text-muted">{t('sourcesTitle', { total: sources.total })}</p>
            <ul className="num m-0 list-none space-y-2.5 p-0 font-sans text-sm">
              {SOURCE_KINDS.map((k) => {
                const share = sources.counts[k] / sources.total;
                return (
                  <li key={k} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2.5 gap-y-1.5 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)_5.5rem]">
                    <span>{tm(`sources.kind.${k}`)}</span>
                    <span className="relative order-last col-span-2 h-2 border-l border-ink sm:order-none sm:col-span-1">
                      <span className="absolute left-0 top-0 h-2 bg-accent" style={{ width: `${(share * 10_000) / axisMax}%` }} />
                    </span>
                    <span className="text-right">
                      {sources.counts[k]} · {format.number(share, { style: 'percent' })}
                    </span>
                  </li>
                );
              })}
              <li aria-hidden="true" className="grid gap-2.5 text-xs text-muted sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)_5.5rem]">
                <span className="hidden sm:block" />
                <span className="relative block h-5 border-t border-muted">
                  {ticks.map((n) => (
                    <span
                      key={n}
                      className={`absolute top-0.5 whitespace-nowrap ${n === 0 ? '' : n === axisMax ? '-translate-x-full sm:-translate-x-1/2' : '-translate-x-1/2'}`}
                      style={{ left: `${(n / axisMax) * 100}%` }}
                    >
                      {n === axisMax ? format.number(n / 100, { style: 'percent' }) : n}
                    </span>
                  ))}
                </span>
                <span className="hidden sm:block" />
              </li>
            </ul>
            <figcaption className="fig-caption">{t('sourcesCaption', { count: sources.unverified })}</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="h-read" className="card">
        <h2 id="h-read" className="h-section mb-5">{t('readTitle')}</h2>
        <div className="flex flex-wrap gap-x-12 gap-y-7">
          <div className="min-w-0 flex-[1_1_18rem]">
            <p className="smallcaps mb-2 text-muted">{t('axis1')}</p>
            <p className="mb-2 flex flex-wrap gap-2.5">
              <IntentionBadge classification={{ tag: 'reduction' }} />
              <IntentionBadge classification={{ tag: 'remigration' }} />
            </p>
            <p className="text-muted">{t('axis1Text')}</p>
          </div>
          <div className="min-w-0 flex-[1_1_18rem]">
            <p className="smallcaps mb-2 text-muted">{t('axis2')}</p>
            <p className="mb-2 flex flex-wrap gap-2.5">
              <ActionStatusBadge classification={{ tag: 'programme' }} />
              <ActionStatusBadge classification={{ tag: 'mesures_concretes' }} />
              <ActionStatusBadge classification={{ tag: 'mesures_concretes_abrogee' }} />
            </p>
            <p className="text-muted">{t('axis2Text')}</p>
          </div>
        </div>
        <p className="mt-8">
          <Link href="/partis" className="text-accent underline underline-offset-2">
            {t('explorePartiesLink')}
          </Link>
        </p>
      </section>
    </div>
  );
}
