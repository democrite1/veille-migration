import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/metadata';
import PageHeader from '@/components/PageHeader';
import SearchBox from '@/components/SearchBox';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'search' });
  // An empty search page is of no use in a search engine's results.
  return { ...(await pageMetadata({ locale, path: '/recherche', title: t('title'), description: t('intro') })), robots: { index: false, follow: true } };
}

export default async function SearchPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SearchPageInner />;
}

function SearchPageInner() {
  const t = useTranslations('search');
  return (
    <div>
      <PageHeader title={t('title')} intro={t('intro')} />
      <SearchBox examples={[t('example1'), t('example2'), t('example3'), t('example4')]} />
      <noscript>
        <p className="mx-auto mt-6 max-w-measure">
          {t('noScript')}{' '}
          <Link href="/partis" className="link">
            {t('browse')}
          </Link>
        </p>
      </noscript>
    </div>
  );
}
