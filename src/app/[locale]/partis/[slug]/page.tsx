import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { getPartyBySlug, getParties } from '@/lib/queries';
import type { Party } from '@/data/types';
import {
  ActionStatusBadge,
  ElectoralStatusBadge,
  IntentionBadge,
} from '@/components/ClassificationBadges';
import SourceCite from '@/components/SourceCite';
import CountryBanner from '@/components/CountryBanner';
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

function PartyPageInner({ party }: { party: Party }) {
  const t = useTranslations('parties');
  const format = useFormatter();
  const locale = useLocale();
  const checked = lastChecked(party);
  const day = (d: string) => <time dateTime={d}>{format.dateTime(isoDay(d), { dateStyle: 'medium' })}</time>;
  const pct = (v: number) => format.number(v / 100, { style: 'percent', maximumFractionDigits: 2 });
  const eu = party.europeanRepresentation;
  const history = party.electoralHistory ?? [];
  const firstRef = 1;

  return (
    <article>
      <header className="border-b border-line pb-8 pt-10 text-center">
        <CountryBanner countryLabel={countryName(party.countryCode, locale)} kind={t('profileKind')} />
        <h1 className="h-page mt-1">{party.name}</h1>
        <p className="mt-2 italic text-muted">{party.positioning}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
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

      <Section id="s-status" title={t('sectionElectoral')} notes={<SourceCite source={party.electoralStatusSource} refNo={firstRef} />}>
        <p>
          {party.electoralStatusDetail}
          <Ref n={firstRef} />
        </p>
      </Section>

      {history.length > 0 ? (
        <Section
          id="s-history"
          title={t('sectionHistory')}
          notes={history.map((r, i) => (
            <SourceCite key={i} source={r.source} refNo={firstRef + 1 + i} hideNote />
          ))}
        >
          <p className="mb-4 text-sm text-muted">{t('historyIntro')}</p>
          <figure className="m-0">
            <div aria-hidden="true" className="num flex justify-between border-b border-ink pb-1 font-sans text-xs text-muted">
              <span>0 %</span>
              <span>25</span>
              <span>50</span>
              <span>75</span>
              <span>100 %</span>
            </div>
            <ol className="m-0 list-none p-0">
              {history.map((r, i) => (
                <li key={i} className="border-b border-line py-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="font-semibold">
                      {r.label}
                      <Ref n={firstRef + 1 + i} />
                    </span>
                    <span className="text-sm text-muted">{day(r.date)}</span>
                  </div>
                  <div className="relative my-2 h-2 border-l border-ink">
                    <span className="absolute left-0 top-0 h-2 bg-accent" style={{ width: `${Math.min(100, (r.seats / r.totalSeats) * 100)}%` }} />
                    <span className="absolute left-1/2 top-[-4px] h-4 border-l border-dashed border-muted" />
                  </div>
                  <div className="num flex flex-wrap justify-between gap-x-4 font-sans text-sm">
                    <span className="text-muted">{r.chamber}</span>
                    <span>
                      {t('seats', { seats: r.seats, total: r.totalSeats })}
                      {r.votePercent != null ? ` · ${t('votes', { pct: pct(r.votePercent) })}` : ''}
                    </span>
                  </div>
                  {r.source.note ? <p className="mt-1 text-sm italic text-muted">{r.source.note}</p> : null}
                </li>
              ))}
            </ol>
            <figcaption className="fig-caption">{t('historyCaption')}</figcaption>
          </figure>
        </Section>
      ) : null}

      {eu || party.localImplantation ? (
        <Section
          id="s-presence"
          title={t('sectionPresence')}
          notes={
            <>
              {eu ? <SourceCite source={eu.source} hideNote refNo={firstRef + history.length + 1} /> : null}
              {party.localImplantation ? (
                <SourceCite source={party.localImplantation.source} refNo={firstRef + history.length + (eu ? 2 : 1)} />
              ) : null}
            </>
          }
        >
          {eu ? (
            <div className="mb-6">
              <p className="smallcaps mb-1 text-muted">{t('europeanParliament')}</p>
              {eu.totalCountryMeps ? (
                <div aria-hidden="true" className="relative my-2 h-2 max-w-md border-l border-ink">
                  <span className="absolute left-0 top-0 h-2 bg-accent" style={{ width: `${(eu.meps / eu.totalCountryMeps) * 100}%` }} />
                </div>
              ) : null}
              <p className="num font-sans">
                {eu.totalCountryMeps ? t('mepsOfTotal', { count: eu.meps, total: eu.totalCountryMeps }) : t('meps', { count: eu.meps })}
                {eu.europeanGroup ? ` — ${t('europeanGroup', { group: eu.europeanGroup })}` : ''}
                <Ref n={firstRef + history.length + 1} />
              </p>
              {eu.source.note ? <p className="mt-1 text-sm italic text-muted">{eu.source.note}</p> : null}
            </div>
          ) : null}
          {party.localImplantation ? (
            <div>
              <p className="smallcaps mb-1 text-muted">{t('localPresence')}</p>
              <p>
                {party.localImplantation.summary}
                {party.localImplantation.mayors != null ? ` (${t('mayors', { count: party.localImplantation.mayors })})` : ''}
                <Ref n={firstRef + history.length + (eu ? 2 : 1)} />
              </p>
            </div>
          ) : null}
        </Section>
      ) : null}

      <Section id="s-intention" title={t('intention')} notes={<SourceCite source={party.intention.source} hideNote />}>
        <p className="mb-3">
          <IntentionBadge classification={party.intention} />
        </p>
        {party.intention.source.note ? <p>{party.intention.source.note}</p> : null}
      </Section>

      <Section id="s-action" title={t('actionStatus')} notes={<SourceCite source={party.actionStatus.source} hideNote />}>
        <p className="mb-3">
          <ActionStatusBadge classification={party.actionStatus} />
        </p>
        {party.actionStatus.source.note ? <p>{party.actionStatus.source.note}</p> : null}
      </Section>

      {party.actionStatusHistory && party.actionStatusHistory.length > 0 ? (
        <Section id="s-status-history" title={t('history')}>
          <ol className="m-0 list-none space-y-4 p-0">
            {party.actionStatusHistory.map((h, i) => (
              <li key={i} className="border-l-2 border-line pl-4">
                <p className="text-sm text-muted">{day(h.date)}</p>
                <p>{h.note}</p>
                {h.source ? <SourceCite source={h.source} /> : null}
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      <Section id="s-profile" title={t('sectionProfile')} notes={<SourceCite source={party.classificationSource} label={t('classificationSource')} />}>
        <p className="mb-5">{party.description}</p>
        <dl className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-x-5 gap-y-2">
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
          {party.founded ? (
            <>
              <dt className="smallcaps text-muted">{t('founded')}</dt>
              <dd className="m-0 font-mono text-sm">{party.founded}</dd>
            </>
          ) : null}
        </dl>
      </Section>
    </article>
  );
}
