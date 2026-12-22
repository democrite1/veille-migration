import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { getPartyBySlug, getParties } from '@/lib/queries';
import type { ElectoralResult, Party, Source } from '@/data/types';
import {
  ActionStatusBadge,
  ElectoralStatusBadge,
  IntentionBadge,
} from '@/components/ClassificationBadges';
import SourceCite from '@/components/SourceCite';
import CountryBanner from '@/components/CountryBanner';
import SeatPie from '@/components/SeatPie';
import { setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import { isoDay, lastChecked } from '@/lib/freshness';
import { countryName } from '@/lib/scope';

export async function generateStaticParams() {
  const parties = await getParties();
  return parties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const party = await getPartyBySlug(slug, locale);
  if (!party) return {};
  return pageMetadata({
    locale,
    path: `/partis/${slug}`,
    title: party.name,
    description: `${countryName(party.countryCode, locale)} — ${party.positioning}`,
  });
}

export default async function PartyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const party = await getPartyBySlug(slug, locale);
  if (!party) notFound();

  return <PartyPageInner party={party} />;
}

/** A numbered section: main column, and its sources as margin notes. */
function Section({ id, title, notes, children }: { id: string; title: string; notes?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="card atlas-row">
      <div className="min-w-0 max-w-measure">
        <h2 id={id} className="h-section mb-4">
          {title}
        </h2>
        {children}
      </div>
      {notes ? <aside className="atlas-notes self-start lg:mt-12">{notes}</aside> : null}
    </section>
  );
}

const Ref = ({ n }: { n: number }) => <sup className="num ml-0.5 font-sans text-xs text-accent">{n}</sup>;

/**
 * Note numbers in reading order. Every source gets one number, the same
 * wherever it is cited, so a margin note and the text it supports agree.
 */
function numberSources(sources: (Source | undefined)[]): (s: Source) => number {
  const numbers = new Map<Source, number>();
  for (const s of sources) if (s && !numbers.has(s)) numbers.set(s, numbers.size + 1);
  return (s) => numbers.get(s) ?? 0;
}

/**
 * Profile order (lot 4, F4): what the party is (lead under the title), what it
 * wants and what it has done (the two axes of the method), then its results,
 * its elected officials and its identity card. National and European results
 * are kept apart from regional and local ones, which do not compare.
 */
function PartyPageInner({ party }: { party: Party }) {
  const t = useTranslations('parties');
  const format = useFormatter();
  const locale = useLocale();
  const checked = lastChecked(party);
  const day = (d: string) => <time dateTime={d}>{format.dateTime(isoDay(d), { dateStyle: 'medium' })}</time>;
  const pct = (v: number) => format.number(v / 100, { style: 'percent', maximumFractionDigits: 2 });
  const share = (seats: number, total: number) => format.number(seats / total, { style: 'percent', maximumFractionDigits: 1 });
  const eu = party.europeanRepresentation;
  const local = party.localImplantation;
  const history = party.electoralHistory ?? [];
  const nationalResults = history.filter((r) => r.level === 'national' || r.level === 'european');
  const regionalResults = history.filter((r) => r.level === 'regional' || r.level === 'local');
  const steps = party.actionStatusHistory ?? [];

  const refOf = numberSources([
    party.intention.source,
    party.actionStatus.source,
    ...steps.map((h) => h.source),
    party.electoralStatusSource,
    ...nationalResults.map((r) => r.source),
    ...regionalResults.map((r) => r.source),
    eu?.source,
    local?.source,
    party.classificationSource,
  ]);

  const results = (list: ElectoralResult[]) => (
    <ol className="m-0 list-none border-t border-ink p-0">
      {list.map((r, i) => (
        <li key={i} className="flex gap-4 border-b border-line py-3">
          <SeatPie seats={r.seats} total={r.totalSeats} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="font-semibold">
                {r.label}
                <Ref n={refOf(r.source)} />
              </span>
              <span className="text-sm text-muted">{day(r.date)}</span>
            </div>
            <div className="num flex flex-wrap justify-between gap-x-4 font-sans text-sm">
              <span className="text-muted">{r.chamber}</span>
              <span>
                {t('seats', { seats: r.seats, total: r.totalSeats, share: share(r.seats, r.totalSeats) })}
                {r.votePercent != null ? ` · ${t('votes', { pct: pct(r.votePercent) })}` : ''}
              </span>
            </div>
            {r.source.note ? <p className="mt-1 text-sm italic text-muted">{r.source.note}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );

  return (
    <article>
      <header className="border-b border-line pb-8 pt-10 text-center">
        <CountryBanner countryLabel={countryName(party.countryCode, locale)} kind={t('profileKind')} />
        <h1 className="h-page mt-1">{party.name}</h1>
        <p className="mt-2 italic text-muted">{party.positioning}</p>
        <p className="mx-auto mt-5 max-w-measure text-[1.05rem] leading-relaxed">{party.description}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <ElectoralStatusBadge status={party.electoralStatus} />
          <IntentionBadge classification={party.intention} />
          <ActionStatusBadge classification={party.actionStatus} />
        </div>
        <p className="mt-2 text-sm">
          <Link href={{ pathname: '/methodologie', hash: 'grille' }} className="text-accent underline underline-offset-2">
            {t('badge.legend')}
          </Link>
        </p>
        {checked ? (
          <p className="mt-4 text-sm text-muted">
            {t.rich('lastCheckedRich', { date: () => day(checked) })}
          </p>
        ) : null}
      </header>

      <Section id="s-intention" title={t('sectionIntention')} notes={<SourceCite source={party.intention.source} refNo={refOf(party.intention.source)} hideNote />}>
        <p className="mb-3">
          <IntentionBadge classification={party.intention} />
        </p>
        {party.intention.source.note ? (
          <p>
            {party.intention.source.note}
            <Ref n={refOf(party.intention.source)} />
          </p>
        ) : null}
      </Section>

      <Section id="s-action" title={t('sectionAction')} notes={<SourceCite source={party.actionStatus.source} refNo={refOf(party.actionStatus.source)} hideNote />}>
        <p className="mb-3">
          <ActionStatusBadge classification={party.actionStatus} />
        </p>
        {party.actionStatus.source.note ? (
          <p>
            {party.actionStatus.source.note}
            <Ref n={refOf(party.actionStatus.source)} />
          </p>
        ) : null}
      </Section>

      {steps.length > 0 ? (
        <Section id="s-steps" title={t('sectionSteps')}>
          <ol className="m-0 list-none space-y-4 p-0">
            {steps.map((h, i) => (
              <li key={i} className="border-l-2 border-line pl-4">
                <p className="text-sm text-muted">{day(h.date)}</p>
                <p>{h.note}</p>
                {h.source ? <SourceCite source={h.source} refNo={refOf(h.source)} /> : null}
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      <Section id="s-status" title={t('sectionElectoral')} notes={<SourceCite source={party.electoralStatusSource} refNo={refOf(party.electoralStatusSource)} />}>
        <p>
          {party.electoralStatusDetail}
          <Ref n={refOf(party.electoralStatusSource)} />
        </p>
      </Section>

      {history.length > 0 ? (
        <Section
          id="s-history"
          title={t('sectionHistory')}
          notes={[...nationalResults, ...regionalResults].map((r, i) => (
            <SourceCite key={i} source={r.source} refNo={refOf(r.source)} hideNote />
          ))}
        >
          <p className="mb-5 text-sm text-muted">{t('historyIntro')}</p>
          <figure className="m-0 space-y-7">
            {nationalResults.length > 0 ? (
              <div>
                <h3 className="smallcaps mb-2 text-muted">{t('historyNational')}</h3>
                {results(nationalResults)}
              </div>
            ) : null}
            {regionalResults.length > 0 ? (
              <div>
                <h3 className="smallcaps mb-2 text-muted">{t('historyRegional')}</h3>
                {results(regionalResults)}
              </div>
            ) : null}
            <figcaption className="fig-caption">{t('historyCaption')}</figcaption>
          </figure>
        </Section>
      ) : null}

      {eu || local ? (
        <Section
          id="s-presence"
          title={t('sectionPresence')}
          notes={
            <>
              {eu ? <SourceCite source={eu.source} refNo={refOf(eu.source)} hideNote /> : null}
              {local ? <SourceCite source={local.source} refNo={refOf(local.source)} /> : null}
            </>
          }
        >
          {eu ? (
            <div className="mb-6">
              <p className="smallcaps mb-2 text-muted">{t('europeanParliament')}</p>
              <div className="flex items-center gap-4">
                {eu.totalCountryMeps ? <SeatPie seats={eu.meps} total={eu.totalCountryMeps} /> : null}
                <p className="num font-sans">
                  {eu.totalCountryMeps ? t('mepsOfTotal', { count: eu.meps, total: eu.totalCountryMeps }) : t('meps', { count: eu.meps })}
                  {eu.europeanGroup ? ` — ${t('europeanGroup', { group: eu.europeanGroup })}` : ''}
                  <Ref n={refOf(eu.source)} />
                </p>
              </div>
              {eu.source.note ? <p className="mt-1 text-sm italic text-muted">{eu.source.note}</p> : null}
            </div>
          ) : null}
          {local ? (
            <div>
              <p className="smallcaps mb-1 text-muted">{t('localPresence')}</p>
              <p>
                {local.summary}
                {local.mayors != null ? ` (${t('mayors', { count: local.mayors })})` : ''}
                <Ref n={refOf(local.source)} />
              </p>
            </div>
          ) : null}
        </Section>
      ) : null}

      <Section
        id="s-profile"
        title={t('sectionProfile')}
        notes={<SourceCite source={party.classificationSource} refNo={refOf(party.classificationSource)} label={t('classificationSource')} />}
      >
        <dl className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-x-5 gap-y-2">
          {party.founded ? (
            <>
              <dt className="smallcaps text-muted">{t('founded')}</dt>
              <dd className="m-0 font-mono text-sm">{party.founded}</dd>
            </>
          ) : null}
          <dt className="smallcaps text-muted">{t('officialSite')}</dt>
          <dd className="m-0 break-words font-mono text-sm">
            <a href={party.officialWebsite} target="_blank" rel="nofollow noopener noreferrer" className="text-accent underline underline-offset-2">
              {party.officialWebsite.replace(/^https?:\/\//, '')}
            </a>
          </dd>
          {party.socialAccounts.length ? (
            <>
              <dt className="smallcaps text-muted">{t('socialAccounts')}</dt>
              <dd className="m-0 flex flex-wrap gap-x-4 gap-y-1">
                {party.socialAccounts.map((s) => (
                  <span key={s.url}>
                    <a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="text-accent underline underline-offset-2">
                      {s.platform}
                    </a>
                    {s.leader ? <span className="text-muted"> · {t('leaderAccount', { name: s.leader })}</span> : null}
                  </span>
                ))}
              </dd>
            </>
          ) : null}
        </dl>
      </Section>
    </article>
  );
}
