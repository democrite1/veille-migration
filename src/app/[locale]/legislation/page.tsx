import { useTranslations } from 'next-intl';
import { getLegislation } from '@/lib/queries';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import SourceCite from '@/components/SourceCite';
import PageHeader from '@/components/PageHeader';
import Entry, { EntryCountries } from '@/components/Entry';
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
  const prose = useProse();

  return (
    <div>
      <PageHeader title={t('title')} intro={t('intro')} />

      <ul className="m-0 list-none p-0">
        {sorted.map((l) => (
          <Entry key={l.id} id={l.id} date={l.date} under={<EntryCountries codes={[l.countryOrLevel]} />} notes={<SourceCite source={l.source} />}>
            <h2 className="h-item">{l.title}</h2>
            <p className="my-2">
              <span className={`tag ${STATUS_STYLES[l.status] ?? ''}`}>{t(`status.${l.status}`)}</span>
            </p>
            <p>{prose(l.description)}</p>
          </Entry>
        ))}
      </ul>
    </div>
  );
}
