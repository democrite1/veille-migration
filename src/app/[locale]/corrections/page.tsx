import { useLocale, useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/metadata';
import { getCorrections, getParties } from '@/lib/queries';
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
  const [sorted, parties] = await Promise.all([getCorrections(locale), getParties(locale)]);
  return <CorrectionsPageInner sorted={sorted} profiles={new Map(parties.map((p) => [`/partis/${p.slug}`, p.name]))} />;
}

function CorrectionsPageInner({ sorted, profiles }: { sorted: Awaited<ReturnType<typeof getCorrections>>; profiles: Map<string, string> }) {
  const t = useTranslations('corrections');
  const tc = useTranslations('common');
  const tn = useTranslations('nav');
  const lang = useLocale() === 'en' ? 'en' : 'fr';
  const prose = useProse();
  // The page concerned, by its name on the site rather than its address (G42).
  const sections: Record<string, string> = {
    '/partis': tn('parties'),
    '/elections': tn('elections'),
    '/legislation': tn('legislation'),
    '/actualites': tn('news'),
    '/methodologie': tn('methodology'),
  };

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
                {profiles.get(c.page) ?? sections[c.page] ?? c.page}
              </Link>
            </p>
          </Entry>
        ))}
      </ol>
    </div>
  );
}
