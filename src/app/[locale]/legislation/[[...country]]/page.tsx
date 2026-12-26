import { notFound } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getLegislation } from '@/lib/queries';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import SourceCite from '@/components/SourceCite';
import PageHeader from '@/components/PageHeader';
import Entry, { EntryCountries } from '@/components/Entry';
import { CountryFilter } from '@/components/FilterPanel';
import { countByCountry, countryName } from '@/lib/scope';
import { useProse } from '@/lib/prose';

// A rejected, struck-down or repealed text must never read as being in force:
// the label fades, and is not struck through, which read as its contrary.
const STATUS_STYLES: Record<string, string> = {
  promulguee: '',
  en_discussion: 'border-dashed',
  rejetee: 'border-line text-muted',
  invalidee: 'border-line text-muted',
  abrogee: 'border-line text-muted',
  caduque: 'border-line text-muted',
};

/**
 * The whole list at /legislation, and one country's at /legislation/DE (lot 13, G40):
 * all written at build time, so that a filter answers at once. The filtered
 * pages name the whole list as the page to index.
 */
type Params = Promise<{ locale: string; country?: string[] }>;

/** Every entry, and those the page shows; a page left without any does not exist. */
async function entriesOf({ locale, country }: Awaited<Params>) {
  const sorted = await getLegislation(locale);
  const shown = country ? sorted.filter((l) => country.length === 1 && l.countryOrLevel === country[0]) : sorted;
  if (!shown.length) notFound();
  return { sorted, shown };
}

export async function generateStaticParams() {
  const codes = new Set((await getLegislation()).map((l) => l.countryOrLevel));
  return [{ country: [] }, ...[...codes].map((code) => ({ country: [code] }))];
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale, country } = await params;
  await entriesOf({ locale, country });
  const t = await getTranslations({ locale, namespace: 'legislation' });
  const title = country ? `${t('title')} — ${countryName(country[0], locale)}` : t('title');
  return pageMetadata({ locale, path: '/legislation', title, description: t('intro') });
}

export default async function LegislationPage({ params }: { params: Params }) {
  const { locale, country } = await params;
  setRequestLocale(locale);
  const { sorted, shown } = await entriesOf({ locale, country });
  return <LegislationPageInner codes={sorted.map((l) => l.countryOrLevel)} shown={shown} country={country?.[0]} />;
}

function LegislationPageInner({ codes, shown, country }: { codes: string[]; shown: Awaited<ReturnType<typeof getLegislation>>; country?: string }) {
  const t = useTranslations('legislation');
  const prose = useProse();

  return (
    <div>
      <PageHeader title={t('title')} intro={t('intro')} />
      <div className="border-b border-line py-6">
        <CountryFilter countries={countByCountry(codes, country)} current={country} href={(code) => (code ? `/legislation/${code}` : '/legislation')} />
      </div>

      <ul className="m-0 list-none p-0">
        {shown.map((l) => (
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
