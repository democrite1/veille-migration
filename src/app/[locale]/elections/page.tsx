import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { getElections } from '@/lib/queries';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import SourceCite from '@/components/SourceCite';
import FlagIcon from '@/components/FlagIcon';
import PageHeader from '@/components/PageHeader';
import { DotKey, LaneTimeline } from '@/components/ElectionTimeline';
import { CONTENT_UPDATED, isoDay } from '@/lib/freshness';
import { countryName } from '@/lib/scope';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'elections' });
  return pageMetadata({ locale, path: '/elections', title: t('title'), description: t('intro') });
}

export default async function ElectionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sorted = await getElections(locale);
  return <ElectionsPageInner sorted={sorted} />;
}

function ElectionsPageInner({ sorted }: { sorted: Awaited<ReturnType<typeof getElections>> }) {
  const t = useTranslations('elections');
  const tc = useTranslations('common');
  const format = useFormatter();
  const locale = useLocale();
  const upcoming = sorted.filter((e) => e.status === 'a_venir').length;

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
        <h2 id="h-list" className="h-section mb-2">{t('listTitle')}</h2>
        <ol className="m-0 list-none p-0">
          {sorted.map((e) => (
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
                  {e.powers}
                </p>
                {e.result ? <p className="mt-2">{e.result}</p> : null}
              </div>
              <aside className="atlas-notes self-start lg:border-t-0 lg:pt-0">
                <SourceCite source={e.source} />
              </aside>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
