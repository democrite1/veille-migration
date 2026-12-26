import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { getElections, getLegislation, getNews, getPartyBySlug, getParties } from '@/lib/queries';
import type { CurrentSeats, ElectoralResult, Party, ResultLevel, Source } from '@/data/types';
import {
  ActionStatusBadge,
  ElectoralStatusBadge,
  IntentionBadge,
} from '@/components/ClassificationBadges';
import { LINE_FILL, lineOf } from '@/lib/lines';
import SourceCite from '@/components/SourceCite';
import CountryBanner from '@/components/CountryBanner';
import CountryTracking, { type CountryEntries } from '@/components/CountryTracking';
import SeatPie from '@/components/SeatPie';
import { setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import { isoDay, isShownElection, lastChecked } from '@/lib/freshness';
import { countryName } from '@/lib/scope';
import { useProse } from '@/lib/prose';

export async function generateStaticParams() {
  const parties = await getParties();
  return parties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const party = await getPartyBySlug(slug, locale);
  if (!party) notFound();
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

  const [parties, elections, laws, news] = await Promise.all([getParties(locale), getElections(locale), getLegislation(locale), getNews(locale)]);
  const code = party.countryCode;
  const inCountry: CountryEntries = {
    parties: parties.filter((p) => p.countryCode === code && p.slug !== slug),
    elections: elections.filter((e) => e.countryCode === code && isShownElection(e)),
    laws: laws.filter((l) => l.countryOrLevel === code),
    news: news.filter((n) => n.countries.includes(code)),
  };
  return <PartyPageInner party={party} inCountry={inCountry} />;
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

const Ref = ({ n }: { n: number | number[] }) => (
  <sup className="num ml-0.5 whitespace-nowrap font-sans text-xs text-accent">{Array.isArray(n) ? n.join(", ") : n}</sup>
);

/**
 * Note numbers in reading order. Every source gets one number, the same
 * wherever it is cited, so a margin note and the text it supports agree. One
 * page read on one day is one note (lot 10), whatever figures it supports.
 */
const pageKey = (s: Source) => `${s.url}|${s.accessedOn ?? s.unverified}`;
function numberSources(sources: (Source | undefined)[]): (s: Source) => number {
  const numbers = new Map<string, number>();
  for (const s of sources) if (s && !numbers.has(pageKey(s))) numbers.set(pageKey(s), numbers.size + 1);
  return (s) => numbers.get(pageKey(s)) ?? 0;
}
const onePerPage = (sources: Source[]) => sources.filter((s, i, all) => all.findIndex((x) => pageKey(x) === pageKey(s)) === i);

/** One tile of the current situation: a pie and its figures, or a bare count. */
type NowItem = { key: string; title: string; pie?: { seats: number; total: number }; lines: ReactNode[]; sources: Source[]; note?: string };

/**
 * Profile order (lot 4): the party's current situation first (F3: national
 * status, then one pie per assembly at each tier, from its current seats when
 * they are recorded (lot 10) and its latest election otherwise), then what it
 * wants and what it has done (the two axes of the method), its results, its
 * local presence and its identity card (F4). National and European results are
 * kept apart from regional and local ones, which do not compare. Last comes
 * what else the site follows in the country (lot 13, G41).
 */
/** MEPs outside any group: a label of its own, not a group's name. */
const NON_ATTACHED = /^Non-(inscrits|attached)$/;

function PartyPageInner({ party, inCountry }: { party: Party; inCountry: CountryEntries }) {
  const t = useTranslations('parties');
  const format = useFormatter();
  const locale = useLocale();
  const checked = lastChecked(party);
  const prose = useProse();
  const day = (d: string) => <time dateTime={d}>{format.dateTime(isoDay(d), { dateStyle: 'long' })}</time>;
  const pct = (v: number) => format.number(v / 100, { style: 'percent', maximumFractionDigits: 2 });
  const share = (seats: number, total: number) => format.number(seats / total, { style: 'percent', maximumFractionDigits: 1 });
  const eu = party.europeanRepresentation;
  const local = party.localImplantation;
  const history = party.electoralHistory ?? [];
  const nationalResults = history.filter((r) => r.level === 'national' || r.level === 'european');
  const regionalResults = history.filter((r) => r.level === 'regional' || r.level === 'local');
  const steps = party.actionStatusHistory ?? [];
  const statusSources = [party.electoralStatusSource, ...(party.electoralStatusMoreSources ?? [])];
  const localSources = local ? [local.source, ...(local.moreSources ?? [])] : [];
  const descriptionSources = party.descriptionSources ?? [];

  // Current situation: the latest result in each assembly (history is sorted
  // most recent first), grouped by tier. Only tiers with sourced figures show.
  const latest = (levels: ResultLevel[]) => {
    const seen = new Set<string>();
    return history.filter((r) => {
      const k = r.chamber ?? r.label;
      if (!levels.includes(r.level) || seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  };
  const resultSources = (r: ElectoralResult): Source[] =>
    !r.government ? [r.source] : r.government.source.url === r.source.url ? [r.government.source] : [r.source, r.government.source];
  // A by-election or a partial renewal fills part of the chamber only: its
  // percentage is one constituency's, and its seats are not all the party has.
  const votes = (r: ElectoralResult) => (r.votePercent == null ? undefined : t(r.seatsContested === 1 ? 'votesInSeat' : 'votes', { pct: pct(r.votePercent) }));
  const atStake = (r: ElectoralResult) => (r.seatsContested && r.seatsContested > 1 ? t('seatsAtStake', { count: r.seatsContested }) : undefined);
  const resultItem = (r: ElectoralResult): NowItem => ({
    key: `${r.chamber}-${r.date}`,
    title: r.chamber ?? r.label,
    pie: { seats: r.seats, total: r.totalSeats },
    lines: [
      t('seats', { seats: r.seats, total: r.totalSeats, share: share(r.seats, r.totalSeats) }),
      ...(votes(r) ? [votes(r)] : []),
      <span key="when" className="text-muted">
        {t.rich('heldOn', { date: () => day(r.date) })}
        {atStake(r) ? ` · ${atStake(r)}` : ''}
      </span>,
    ],
    note: r.government?.summary,
    sources: resultSources(r),
  });
  const wonLine = (r: ElectoralResult) => (
    <span key="won" className="text-muted">
      {t.rich(r.seatsContested === 1 ? 'wonAtByElection' : 'wonOn', { seats: r.seats, date: () => day(r.date) })}
      {[atStake(r), votes(r)].filter(Boolean).map((x) => ` · ${x}`)}
    </span>
  );
  // Seats held today, then the result they come from (lot 10): members leave,
  // join or lose their seat between two elections.
  const currentItem = (c: CurrentSeats, r?: ElectoralResult): NowItem => ({
    key: `${c.chamber}-now`,
    title: c.chamber,
    pie: { seats: c.seats, total: c.totalSeats },
    lines: [
      <span key="now">
        {t('seats', { seats: c.seats, total: c.totalSeats, share: share(c.seats, c.totalSeats) })}{' '}
        {t.rich('asOf', { date: () => day(c.source.accessedOn) })}
      </span>,
      ...(r ? [wonLine(r)] : []),
    ],
    note: [c.source.note, r?.government?.summary].filter(Boolean).join(' ') || undefined,
    sources: [c.source, ...(r ? resultSources(r) : [])],
  });
  // Elected officials counted in the profile's local presence: a pie when the
  // whole is sourced too (communes, regional seats), a bare count otherwise.
  const countItem = (
    key: string,
    title: string,
    n: number,
    of: number | undefined,
    bare: (n: number) => string,
    withTotal?: (n: number, of: number) => string,
    note?: string,
  ): NowItem => ({
    key,
    title,
    pie: of ? { seats: n, total: of } : undefined,
    lines: [of && withTotal ? withTotal(n, of) : bare(n)],
    note,
    sources: of && local?.totalsSource ? [local.source, local.totalsSource] : local ? [local.source] : [],
  });
  const nationalNow = latest(['national']);
  const current = party.currentSeats ?? [];
  const euVote = latest(['european'])[0];
  const regionalNow = latest(['regional']);
  // The profile's regional seat count, unless a result already shows the same seats (lot 6).
  const regionalCount = local?.regionalCouncillors != null && !regionalNow.some((r) => r.seats === local.regionalCouncillors && r.totalSeats === local.regionalCouncillorsOf);
  const nowGroups: { level: ResultLevel; items: NowItem[] }[] = [
    {
      level: 'national' as const,
      items: [
        ...nationalNow.map((r) => {
          const c = current.find((x) => x.chamber === r.chamber);
          return c ? currentItem(c, r) : resultItem(r);
        }),
        // Seats held without a national election of its own: members who joined the party (UDR, Futuro Nazionale).
        ...current.filter((c) => !nationalNow.some((r) => r.chamber === c.chamber)).map((c) => currentItem(c)),
      ],
    },
    {
      level: 'european' as const,
      items: eu
        ? [
            {
              key: 'eu',
              title: t('europeanParliament'),
              pie: eu.totalCountryMeps ? { seats: eu.meps, total: eu.totalCountryMeps } : undefined,
              lines: [
                <span key="now">
                  {eu.totalCountryMeps
                    ? t('mepsOfTotalShare', { count: eu.meps, total: eu.totalCountryMeps, share: share(eu.meps, eu.totalCountryMeps) })
                    : t('meps', { count: eu.meps })}{' '}
                  {t.rich('asOf', { date: () => day(eu.source.accessedOn) })}
                </span>,
                ...(eu.europeanGroup ? [NON_ATTACHED.test(eu.europeanGroup) ? eu.europeanGroup : t('europeanGroup', { group: eu.europeanGroup })] : []),
                // The party's own list at the last European election, when it ran (lot 5).
                ...(euVote ? [wonLine(euVote)] : []),
              ],
              // One note when both figures come from the same results page.
              sources: !euVote ? [eu.source] : euVote.source.url === eu.source.url ? [euVote.source] : [eu.source, euVote.source],
              note: eu.source.note,
            },
          ]
        : latest(['european']).map(resultItem),
    },
    {
      level: 'regional' as const,
      items: [
        ...regionalNow.map(resultItem),
        ...(local?.regionalCouncillors != null && regionalCount
          ? [countItem('councillors', t('regionalCouncillorsTitle'), local.regionalCouncillors, local.regionalCouncillorsOf, (n) => t('regionalCouncillors', { count: n }), (n, of) => t('regionalCouncillorsOf', { count: n, total: of, share: share(n, of) }))]
          : []),
      ],
    },
    {
      level: 'local' as const,
      items: [
        ...latest(['local']).map(resultItem),
        ...(local?.mayors != null
          ? [countItem('mayors', t('mayorsTitle'), local.mayors, local.mayorsOf, (n) => t('mayors', { count: n }), (n, of) => t('mayorsOf', { count: n, total: of, share: share(n, of) }), local.mayorsNote)]
          : []),
        ...(local?.localCouncillors != null
          ? [countItem('local-councillors', t('localCouncillorsTitle'), local.localCouncillors, undefined, (n) => t('localCouncillors', { count: n }))]
          : []),
      ],
    },
  ].filter((g) => g.items.length > 0);

  const refOf = numberSources([
    ...statusSources,
    ...nowGroups.flatMap((g) => g.items.flatMap((i) => i.sources)),
    party.intention.source,
    party.actionStatus.source,
    ...steps.map((h) => h.source),
    ...nationalResults.map((r) => r.source),
    ...regionalResults.map((r) => r.source),
    eu?.source,
    ...localSources,
    ...descriptionSources,
    party.classificationSource,
  ]);

  const results = (list: ElectoralResult[]) => (
    <ol className="m-0 list-none border-t border-ink p-0">
      {list.map((r, i) => (
        <li key={i} className="flex gap-4 border-b border-line py-3">
          <SeatPie seats={r.seats} total={r.totalSeats} fill={LINE_FILL[lineOf(party.intention)]} />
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
                {[atStake(r), votes(r)].filter(Boolean).map((x) => ` · ${x}`)}
              </span>
            </div>
            {r.source.note ? <p className="mt-1 text-sm italic text-muted">{prose(r.source.note)}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );

  return (
    <article>
      <header className="page-head">
        <CountryBanner countryCode={party.countryCode} countryLabel={countryName(party.countryCode, locale)} />
        <h1 className="h-page mt-1">{party.name}</h1>
        <p className="mt-2 italic text-muted">{party.positioning}</p>
        <p className="mx-auto mt-5 max-w-measure text-[1.05rem] leading-relaxed">
          {prose(party.description)}
          {descriptionSources.length ? <Ref n={descriptionSources.map(refOf)} /> : null}
        </p>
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

      <Section
        id="s-now"
        title={t('sectionNow')}
        notes={onePerPage([...statusSources, ...nowGroups.flatMap((g) => g.items.flatMap((i) => i.sources))]).map((src) => (
          <SourceCite key={refOf(src)} source={src} refNo={refOf(src)} hideNote={!statusSources.includes(src)} />
        ))}
      >
        <p className="mb-6 font-serif text-[1.6rem] leading-tight">{t(`now.${party.electoralStatus}`)}</p>
        {nowGroups.length > 0 ? (
          <figure className="m-0 space-y-6">
            {nowGroups.map((g) => (
              <div key={g.level}>
                <h3 className="smallcaps mb-3 border-b border-ink pb-1 text-muted">{t(`level.${g.level}`)}</h3>
                <ul className="m-0 grid list-none gap-x-6 gap-y-5 p-0 sm:grid-cols-2">
                  {g.items.map((item) => (
                    <li key={item.key} className={`flex items-start gap-3${item.note ? ' sm:col-span-2' : ''}`}>
                      {item.pie ? <SeatPie seats={item.pie.seats} total={item.pie.total} size={56} fill={LINE_FILL[lineOf(party.intention)]} /> : null}
                      <div className="min-w-0">
                        <p className="font-semibold leading-snug">
                          {item.title}
                          <Ref n={[...new Set(item.sources.map(refOf))]} />
                        </p>
                        {item.lines.map((line, i) => (
                          <p key={i} className="num font-sans text-sm">
                            {line}
                          </p>
                        ))}
                        {item.note ? <p className="mt-1 text-sm italic text-muted">{prose(item.note)}</p> : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <figcaption className="fig-caption">{t('nowCaption')}</figcaption>
          </figure>
        ) : null}
        <p className="mt-6">
          {prose(party.electoralStatusDetail)}
          <Ref n={statusSources.map(refOf)} />
        </p>
      </Section>

      <Section id="s-intention" title={t('sectionIntention')} notes={<SourceCite source={party.intention.source} refNo={refOf(party.intention.source)} hideNote />}>
        <p className="mb-3">
          <IntentionBadge classification={party.intention} />
        </p>
        {party.intention.source.note ? (
          <p>
            {prose(party.intention.source.note)}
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
            {prose(party.actionStatus.source.note)}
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
                <p>{prose(h.note)}</p>
                {h.source ? <SourceCite source={h.source} refNo={refOf(h.source)} /> : null}
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      {history.length > 0 ? (
        <Section
          id="s-history"
          title={t('sectionHistory')}
          notes={onePerPage([...nationalResults, ...regionalResults].map((r) => r.source)).map((src) => (
            <SourceCite key={refOf(src)} source={src} refNo={refOf(src)} hideNote />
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

      {local ? (
        <Section id="s-presence" title={t('sectionPresence')} notes={localSources.map((s) => <SourceCite key={refOf(s)} source={s} refNo={refOf(s)} />)}>
          <p>
            {prose(local.summary)}
            <Ref n={localSources.map(refOf)} />
          </p>
        </Section>
      ) : null}

      <Section
        id="s-profile"
        title={t('sectionProfile')}
        notes={
          <>
            {descriptionSources.map((s) => (
              <SourceCite key={refOf(s)} source={s} refNo={refOf(s)} label={t('descriptionSource')} />
            ))}
            <SourceCite source={party.classificationSource} refNo={refOf(party.classificationSource)} label={t('classificationSource')} />
          </>
        }
      >
        {/* On a phone the label goes above the value, which had a third of the width. */}
        <dl className="grid gap-x-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-y-2 [&>dd]:mb-3 sm:[&>dd]:mb-0">
          {party.founded ? (
            <>
              <dt className="smallcaps text-muted">{t('founded')}</dt>
              <dd className="font-mono text-sm">{party.founded}</dd>
            </>
          ) : null}
          <dt className="smallcaps text-muted">{t('officialSite')}</dt>
          <dd className="min-w-0 break-words font-mono text-sm">
            <a href={party.officialWebsite} target="_blank" rel="nofollow noopener noreferrer" className="text-accent underline underline-offset-2">
              {party.officialWebsite.replace(/^https?:\/\//, '')}
            </a>
          </dd>
          {party.socialAccounts.length ? (
            <>
              <dt className="smallcaps text-muted">{t('socialAccounts')}</dt>
              <dd className="flex min-w-0 flex-wrap gap-x-4 gap-y-1">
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

      {Object.values(inCountry).some((list) => list.length > 0) ? (
        <Section id="s-country" title={t('sectionCountry', { country: countryName(party.countryCode, locale) })}>
          <CountryTracking code={party.countryCode} entries={inCountry} />
        </Section>
      ) : null}
    </article>
  );
}
