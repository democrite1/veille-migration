import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import PageHeader from '@/components/PageHeader';
import SearchIcon from '@/components/SearchIcon';

// The language is read in the address, which Next hands to this file as it does
// to a page. Left to itself next-intl would look for it in the request, which
// pages built in advance may not do: an unknown profile or country then
// answered 500 instead of 404 (lot 13, G42).
export async function generateMetadata({ params }: { params?: Promise<{ locale: string }> }) {
  const locale = (await params)?.locale ?? routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: 'notFound' });
  return { title: t('title') };
}

export default function NotFound() {
  const t = useTranslations('notFound');
  const ts = useTranslations('search');

  return (
    <PageHeader title={t('title')} intro={t('text')}>
      <Link href="/recherche" className="search-link mx-auto mt-6 max-w-[26rem]">
        <SearchIcon className="h-5 w-5" />
        {ts('openLong')}
      </Link>
      <p className="mt-5">
        <Link href="/" className="link">
          {t('home')}
        </Link>
      </p>
    </PageHeader>
  );
}
