import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import PageHeader from '@/components/PageHeader';
import SearchIcon from '@/components/SearchIcon';

export async function generateMetadata() {
  const t = await getTranslations('notFound');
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
