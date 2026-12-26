import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { getElections, getParties } from '@/lib/queries';
import { Link } from '@/i18n/navigation';
import ResultPie from '@/components/ResultPie';
import { trackedResults, type ChamberResult } from '@/lib/electionResults';
import { LINE_BG, LINE_FILL } from '@/lib/lines';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import SourceCite from '@/components/SourceCite';
import FlagIcon from '@/components/FlagIcon';
import PageHeader from '@/components/PageHeader';
import { DotKey, LaneTimeline } from '@/components/ElectionTimeline';
import { CONTENT_UPDATED, isoDay, isShownElection } from '@/lib/freshness';
import { countryName } from '@/lib/scope';
import { useProse } from '@/lib/prose';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'elections' });
  return pageMetadata({ locale, path: '/elections', title: t('title'), description: t('intro') });
}

type View = 'results' | 'upcoming';

export default async function ElectionsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const view: View = (await searchParams).show === 'upcoming' ? 'upcoming' : 'results';
  const sorted = (await getElections(locale)).filter(isShownElection);
  const parties = await getParties(locale);
  const results = Object.fromEntries(sorted.map((e) => [e.id, trackedResults(e, parties)]));
  return <ElectionsPageInner sorted={sorted} results={results} view={view} />;
}

/** One assembly: the pie and, beside it, every slice named with its figures (lot 5, G5). */
function Chamber({ c }: { c: ChamberResult }) {
  const t = useTranslations('elections');
  const format = useFormatter();
  const share = (n: number) => format.number(n / c.total, { style: 'percent', maximumFractionDigits: 1 });
  const others = c.total - c.results.reduce((sum, r) => sum + r.seats, 0);
  return (
    <figure className="m-0 mt-4 flex items-start gap-4">
      <ResultPie slices={c.results.map((r) => ({ seats: r.seats, fill: LINE_FILL[r.line] }))} total={c.total} />
      <figcaption className="num min-w-0 font-sans text-sm">
        <p className="smallcaps text-muted">
          {c.chamber} · {t('assembly', { total: c.total })}
        </p>
        <ul className="m-0 mt-1 list-none space-y-0.5 p-0">
          {c.results.map((r) => (
            <li key={r.party.slug} className="flex items-baseline gap-2">
              <span aria-hidden="true" className={`badge-swatch ${LINE_BG[r.line]}`} />
              <span>
                <Link href={`/partis/${r.party.slug}`} className="underline decoration-line underline-offset-2 hover:text-accent">
                  {r.party.name}
                </Link>
                {' — '}
                {t('partySeats', { seats: r.seats, share: share(r.seats) })}
                {r.votePercent != null ? ` · ${t('votes', { pct: format.number(r.votePercent / 100, { style: 'percent', maximumFractionDigits: 2 }) })}` : ''}
              </span>
            </li>
          ))}
          <li className="flex items-baseline gap-2 text-muted">
            <span aria-hidden="true" className="badge-swatch bg-line" />
            {t('otherSeats', { count: others, share: share(others) })}
          </li>
        </ul>
      </figcaption>
    </figure>
  );
}

function ElectionsPageInner({
  sorted,
  results,
  view,
}: {
  sorted: Awaited<ReturnType<typeof getElections>>;
  results: Record<string, ChamberResult[]>;
  view: View;
}) {
  const t = useTranslations('elections');
  const tc = useTranslations('common');
  const format = useFormatter();
  const locale = useLocale();
  const prose = useProse();
  const upcoming = sorted.filter((e) => e.status === 'a_venir').length;
  // Results newest first; upcoming soonest first.
  const listed =
    view === 'upcoming' ? sorted.filter((e) => e.status === 'a_venir').reverse() : sorted.filter((e) => e.status !== 'a_venir');

  return (
    <div>
      <PageHeader kicker={t('kicker')} title={t('title')} intro={t('intro')} />

      <section aria-labelledby="h-timeline" className="card">
        <h2 id="h-timeline" className="h-section mb-2">{t('timelineTitle')}</h2>
        <p className="mb-4 max-w-measure text-muted">{t('timelineIntro')}</p>
        <figure className="m-0">
          <LaneTimeline
            elections={sorted}
            today={CONTENT_UPDATED}
            label={t('timelineLabel', { count: sorted.length })}
            laneLabels={{ national: t('lane.national'), regional: t('lane.regional'), local: t('lane.local'), partial: t('lane.partial') }}
          />
          <div className="legend mt-3">
            <span className="inline-flex items-center gap-1.5">
              <DotKey upcoming={false} />
              {t('legendKnown', { count: sorted.length - upcoming })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <DotKey upcoming />
              {t('legendUpcoming', { count: upcoming })}
            </span>
            <span>{t('legendScale')}</span>
          </div>
          <figcaption className="fig-caption">{t('timelineCaption', { count: sorted.length })}</figcaption>
        </figure>
      </section>

      <section aria-labelledby="h-list" className="card">
        <h2 id="h-list" className="h-section mb-2">{view === 'upcoming' ? t('listTitleUpcoming') : t('listTitle')}</h2>
        <nav aria-label={t('listFilter')} className="mb-4 flex flex-wrap gap-2">
          <Link href={{ pathname: '/elections', hash: 'h-list' }} className={`chip ${view === 'results' ? 'chip-active' : ''}`} aria-current={view === 'results' ? 'page' : undefined}>
            {t('showResults', { count: sorted.length - upcoming })}
          </Link>
          <Link
            href={{ pathname: '/elections', query: { show: 'upcoming' }, hash: 'h-list' }}
            className={`chip ${view === 'upcoming' ? 'chip-active' : ''}`}
            aria-current={view === 'upcoming' ? 'page' : undefined}
          >
            {t('showUpcoming', { count: upcoming })}
          </Link>
        </nav>
        <p className="legend mb-4">
          <span>{t('pieKey')}</span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="badge-swatch bg-remigration" />
            {t('pieRemigration')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="badge-swatch bg-reduction" />
            {t('pieReduction')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="badge-swatch bg-line" />
            {t('pieOthers')}
          </span>
        </p>
        <ol className="m-0 list-none p-0">
          {listed.map((e) => (
            <li key={e.id} id={e.id} className="election-item scroll-mt-6 grid grid-cols-1 gap-x-8 gap-y-2 border-t border-line py-6 first:border-t-0 lg:grid-cols-[9rem_minmax(0,1fr)_16rem]">
              <div>
                <p>
                  <time dateTime={e.date}>{format.dateTime(isoDay(e.date), { dateStyle: 'medium' })}</time>
                </p>
                <p className="smallcaps flex items-center gap-1.5 text-muted">
                  <FlagIcon countryCode={e.countryCode} className="h-3 w-auto" />
                  {countryName(e.countryCode, locale)}
                </p>
              </div>
              <div className="min-w-0 max-w-measure">
                <h3 className="h-item">{e.scopeName}</h3>
                <p className="my-2 flex flex-wrap items-center gap-2">
                  <span className="tag">{t(`level.${e.level}`)}</span>
                  <span className={`tag ${e.status === 'a_venir' ? 'tag-upcoming' : ''}`}>
                    {e.status === 'resultat_connu' ? t('statusKnown') : t('statusUpcoming')}
                  </span>
                  <span className="num font-sans text-sm text-muted">
                    {t('mandate', { duration: e.mandateDuration })}
                    {e.seatsContested && e.totalSeats
                      ? ` · ${t('seatsContested', { count: e.seatsContested, total: e.totalSeats })}`
                      : e.totalSeats
                        ? ` · ${t('assembly', { total: e.totalSeats })}`
                        : ''}
                  </span>
                </p>
                <p className="text-muted">
                  <span className="smallcaps">{tc('field', { label: t('powers') })}</span>
                  {prose(e.powers)}
                </p>
                {e.result ? <p className="mt-2">{prose(e.result)}</p> : null}
                {results[e.id].map((c) => (
                  <Chamber key={c.chamber} c={c} />
                ))}
              </div>
              <aside className="atlas-notes self-start lg:border-t-0 lg:pt-0">
                {[e.source, ...(e.moreSources ?? [])].map((s) => (
                  <SourceCite key={s.url} source={s} />
                ))}
              </aside>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
