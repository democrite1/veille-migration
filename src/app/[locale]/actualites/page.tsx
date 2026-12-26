import { useTranslations } from 'next-intl';
import { getNews } from '@/lib/queries';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import SourceCite from '@/components/SourceCite';
import PageHeader from '@/components/PageHeader';
import Entry, { EntryCountries } from '@/components/Entry';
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
  const prose = useProse();

  return (
    <div>
      <PageHeader title={t('title')} intro={t('intro')} />

      <ul className="m-0 list-none p-0">
        {sorted.map((n) => (
          <Entry key={n.id} id={n.id} date={n.date} under={<EntryCountries codes={n.countries} />} notes={<SourceCite source={n.source} />}>
            <h2 className="h-item">{n.title}</h2>
            <p className="mt-2">{prose(n.summary)}</p>
            <p className="mt-2 text-muted">
              <span className="smallcaps">{tc('field', { label: t('legalStatus') })}</span>
              {prose(n.legalStatus)}
            </p>
          </Entry>
        ))}
      </ul>
    </div>
  );
}
