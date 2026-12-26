import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { getLegislation } from '@/lib/queries';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import SourceCite from '@/components/SourceCite';
import { isoDay } from '@/lib/freshness';
import PageHeader from '@/components/PageHeader';
import { countryName } from '@/lib/scope';
import { useProse } from '@/lib/prose';

// A rejected, struck-down or repealed text must never read as being in force.
const STATUS_STYLES: Record<string, string> = {
  promulguee: '',
  en_discussion: 'border-dashed',
  rejetee: 'text-muted line-through',
  invalidee: 'text-muted line-through',
  abrogee: 'text-muted line-through',
  caduque: 'text-muted line-through',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legislation' });
  return pageMetadata({ locale, path: '/legislation', title: t('title'), description: t('intro') });
}

export default async function LegislationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sorted = await getLegislation(locale);
  return <LegislationPageInner sorted={sorted} />;
}

function LegislationPageInner({ sorted }: { sorted: Awaited<ReturnType<typeof getLegislation>> }) {
  const t = useTranslations('legislation');
  const format = useFormatter();
  const locale = useLocale();
  const prose = useProse();

  return (
    <div className="space-y-8">
      <PageHeader title={t('title')} intro={t('intro')} />

      <ul className="space-y-4">
        {sorted.map((l) => (
          <li key={l.id} className="card space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="h-item">{l.title}</h2>
              <div className="flex flex-wrap gap-2">
                <span className="tag">{countryName(l.countryOrLevel, locale)}</span>
                <span className={`tag ${STATUS_STYLES[l.status] ?? ''}`}>
                  {t(`status.${l.status}`)}
                </span>
              </div>
            </div>
            <p className="text-sm text-muted">
              <time dateTime={l.date}>{format.dateTime(isoDay(l.date), { dateStyle: 'long' })}</time>
            </p>
            <p className="text-sm">{prose(l.description)}</p>
            <SourceCite source={l.source} />
          </li>
        ))}
      </ul>
    </div>
  );
}
