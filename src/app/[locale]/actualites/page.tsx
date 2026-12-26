import { useFormatter, useTranslations } from 'next-intl';
import { getNews } from '@/lib/queries';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import SourceCite from '@/components/SourceCite';
import FlagIcon from '@/components/FlagIcon';
import PageHeader from '@/components/PageHeader';
import { isoDay } from '@/lib/freshness';
import { useProse } from '@/lib/prose';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'news' });
  return pageMetadata({ locale, path: '/actualites', title: t('title'), description: t('intro') });
}

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sorted = await getNews(locale);
  return <NewsPageInner sorted={sorted} />;
}

function NewsPageInner({ sorted }: { sorted: Awaited<ReturnType<typeof getNews>> }) {
  const t = useTranslations('news');
  const tc = useTranslations('common');
  const format = useFormatter();
  const prose = useProse();

  return (
    <div className="space-y-8">
      <PageHeader title={t('title')} intro={t('intro')} />

      <ul className="space-y-6">
        {sorted.map((n) => (
          <li key={n.id} className="card space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="h-item flex flex-wrap items-center gap-2">
                {n.countries.length > 0 && (
                  <span className="inline-flex gap-1">
                    {n.countries.map((c) => (
                      <FlagIcon key={c} countryCode={c} className="h-4 w-auto rounded-[1px]" />
                    ))}
                  </span>
                )}
                {n.title}
              </h2>
              <time dateTime={n.date} className="text-sm text-muted">
                {format.dateTime(isoDay(n.date), { dateStyle: 'long' })}
              </time>
            </div>
            <p className="text-sm">{prose(n.summary)}</p>
            <p className="text-sm">
              <span className="font-medium">{tc('field', { label: t('legalStatus') })}</span>
              {prose(n.legalStatus)}
            </p>
            <SourceCite source={n.source} />
          </li>
        ))}
      </ul>
    </div>
  );
}
