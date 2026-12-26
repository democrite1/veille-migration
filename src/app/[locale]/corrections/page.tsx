import { useLocale, useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/metadata';
import { getCorrections } from '@/lib/queries';
import PageHeader from '@/components/PageHeader';
import SourceCite from '@/components/SourceCite';
import Entry from '@/components/Entry';
import { useProse } from '@/lib/prose';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'corrections' });
  return pageMetadata({ locale, path: '/corrections', title: t('title'), description: t('intro') });
}

export default async function CorrectionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CorrectionsPageInner sorted={await getCorrections(locale)} />;
}

function CorrectionsPageInner({ sorted }: { sorted: Awaited<ReturnType<typeof getCorrections>> }) {
  const t = useTranslations('corrections');
  const tc = useTranslations('common');
  const lang = useLocale() === 'en' ? 'en' : 'fr';
  const prose = useProse();

  return (
    <div>
      <PageHeader title={t('title')} intro={t('intro')} />

      <ol className="m-0 list-none p-0">
        {sorted.map((c) => (
          <Entry
            key={c.id}
            id={c.id}
            date={c.date}
            under={<p className="smallcaps text-muted">{t(`kind_${c.kind}`)}</p>}
            notes={c.source ? <SourceCite source={c.source} /> : null}
          >
            <p>{prose(c.summary[lang])}</p>
            <p className="mt-2 text-sm">
              <span className="text-muted">{tc('field', { label: t('page') })}</span>
              <Link href={c.page} className="link">
                {c.page}
              </Link>
            </p>
          </Entry>
        ))}
      </ol>
    </div>
  );
}
