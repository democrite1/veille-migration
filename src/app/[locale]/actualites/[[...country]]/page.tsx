import { notFound } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getNews } from '@/lib/queries';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import SourceCite from '@/components/SourceCite';
import PageHeader from '@/components/PageHeader';
import Entry, { EntryCountries } from '@/components/Entry';
import { CountryFilter } from '@/components/FilterPanel';
import { countByCountry, countryName } from '@/lib/scope';
import { useProse } from '@/lib/prose';

/**
 * The whole list at /actualites, and one country's at /actualites/DE (lot 13, G40):
 * all written at build time, so that a filter answers at once. The filtered
 * pages name the whole list as the page to index.
 */
type Params = Promise<{ locale: string; country?: string[] }>;

/** Every entry, and those the page shows; a page left without any does not exist. */
async function entriesOf({ locale, country }: Awaited<Params>) {
  const sorted = await getNews(locale);
  const shown = country ? sorted.filter((n) => country.length === 1 && n.countries.includes(country[0])) : sorted;
  if (!shown.length) notFound();
  return { sorted, shown };
}

export async function generateStaticParams() {
  const codes = new Set((await getNews()).flatMap((n) => n.countries));
  return [{ country: [] }, ...[...codes].map((code) => ({ country: [code] }))];
}

export async function generateMetadata({ params }: { params: Params }) {
  const { locale, country } = await params;
  await entriesOf({ locale, country });
  const t = await getTranslations({ locale, namespace: 'news' });
  const title = country ? `${t('title')} — ${countryName(country[0], locale)}` : t('title');
  return pageMetadata({ locale, path: '/actualites', title, description: t('intro') });
}

export default async function NewsPage({ params }: { params: Params }) {
  const { locale, country } = await params;
  setRequestLocale(locale);
  const { sorted, shown } = await entriesOf({ locale, country });
  return <NewsPageInner codes={sorted.flatMap((n) => n.countries)} shown={shown} country={country?.[0]} />;
}

function NewsPageInner({ codes, shown, country }: { codes: string[]; shown: Awaited<ReturnType<typeof getNews>>; country?: string }) {
  const t = useTranslations('news');
  const tc = useTranslations('common');
  const prose = useProse();

  return (
    <div>
      <PageHeader title={t('title')} intro={t('intro')} />
      <div className="border-b border-line py-6">
        <CountryFilter countries={countByCountry(codes, country)} current={country} href={(code) => (code ? `/actualites/${code}` : '/actualites')} />
      </div>

      <ul className="m-0 list-none p-0">
        {shown.map((n) => (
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
