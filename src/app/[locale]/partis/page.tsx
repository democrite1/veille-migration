import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { getParties } from '@/lib/queries';
import {
  ActionStatusBadge,
  ElectoralStatusBadge,
  IntentionBadge,
} from '@/components/ClassificationBadges';
import FlagIcon from '@/components/FlagIcon';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import PageHeader from '@/components/PageHeader';
import { countryName } from '@/lib/scope';
import { LINE_BG, LINE_BORDER, lineOf } from '@/lib/lines';
import { FILTER_VALUES, matches, readFilters, withFilters, type FilterKey, type PartyFilters } from '@/lib/partyFilters';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({ locale, path: '/partis', title: t('partiesTitle'), description: t('partiesDescription') });
}

export default async function PartiesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const filters = readFilters(await searchParams);
  const allParties = await getParties(locale);
  return <PartiesPageInner filters={filters} allParties={allParties} />;
}

type Parties = Awaited<ReturnType<typeof getParties>>;

/**
 * Directory (lot 5, G2): filter by country and by each badge of the method.
 * Filters combine; a chip shows how many parties the list would hold with it,
 * and clicking an active chip removes it.
 */
function PartiesPageInner({ filters, allParties }: { filters: PartyFilters; allParties: Parties }) {
  const t = useTranslations('parties');
  const tb = useTranslations('parties.badge');
  const locale = useLocale();
  const filtered = allParties.filter((p) => matches(p, filters));
  const countries = Array.from(new Set(allParties.map((p) => p.countryCode))).sort((a, b) =>
    countryName(a, locale).localeCompare(countryName(b, locale), locale),
  );
  const active = Object.values(filters).some(Boolean);
  const countWith = (change: PartyFilters) => allParties.filter((p) => matches(p, { ...filters, ...change })).length;

  const labels: Record<FilterKey, Record<string, string>> = {
    intention: { remigration: tb('remigration'), reduction: tb('reduction') },
    action: { programme: tb('programme'), mesures_concretes: tb('measures'), mesures_concretes_abrogee: tb('measuresRepealed') },
    status: { pouvoir: tb('power'), opposition: tb('opposition'), 'extra-parlementaire': tb('extra') },
  };
  const groupName: Record<FilterKey, string> = { intention: tb('intention'), action: tb('action'), status: tb('status') };

  return (
    <div className="space-y-8">
      <PageHeader title={t('title')} />

      <nav aria-label={t('filterCountries')} className="flex flex-wrap gap-2 text-sm">
        <Link href={{ pathname: '/partis', query: withFilters(filters, { country: undefined }) }} className={`chip ${!filters.country ? 'chip-active' : ''}`}>
          {t('filterAll')}
        </Link>
        {countries.map((c) => (
          <Link
            key={c}
            href={{ pathname: '/partis', query: withFilters(filters, { country: filters.country === c ? undefined : c }) }}
            className={`chip ${filters.country === c ? 'chip-active' : ''}`}
            aria-current={filters.country === c ? 'true' : undefined}
          >
            <FlagIcon countryCode={c} className="h-3.5 w-auto rounded-[1px]" /> {countryName(c, locale)}
          </Link>
        ))}
      </nav>

      <nav aria-label={t('filterBadges')} className="space-y-2 text-sm">
        {(Object.keys(FILTER_VALUES) as FilterKey[]).map((key) => (
          <div key={key} className="flex flex-wrap items-center gap-2">
            <span className="smallcaps w-20 text-muted">{groupName[key]}</span>
            {FILTER_VALUES[key].map((value) => {
              const on = filters[key] === value;
              const n = on ? filtered.length : countWith({ [key]: value });
              return (
                <Link
                  key={value}
                  href={{ pathname: '/partis', query: withFilters(filters, { [key]: on ? undefined : value }) }}
                  className={`chip ${on ? 'chip-active' : ''} ${!on && n === 0 ? 'text-muted' : ''}`}
                  aria-current={on ? 'true' : undefined}
                >
                  {key === 'intention' ? <span aria-hidden="true" className={`badge-swatch ${LINE_BG[value as 'remigration' | 'reduction']}`} /> : null}
                  {labels[key][value]}
                  <span className={`num ${on ? '' : 'text-muted'}`}>{n}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <p className="flex flex-wrap items-baseline gap-x-4 border-b border-ink pb-2 font-sans">
        <span className="num">{t('filterCount', { count: filtered.length, total: allParties.length })}</span>
        {active ? (
          <Link href="/partis" className="text-sm text-accent underline underline-offset-2">
            {t('filterClear')}
          </Link>
        ) : null}
      </p>

      <ul className="grid gap-4 sm:grid-cols-2">
        {filtered.map((party) => (
          <li key={party.slug} className={`card flex flex-col gap-3 border-l-4 pl-4 ${LINE_BORDER[lineOf(party.intention)]}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <Link href={`/partis/${party.slug}`} className="h-item hover:text-accent">
                  {party.name}
                </Link>
                <p className="flex items-center gap-1.5 text-sm text-muted">
                  <FlagIcon countryCode={party.countryCode} className="h-3.5 w-auto rounded-[1px]" />
                  {countryName(party.countryCode, locale)} — {party.positioning}
                </p>
              </div>
              <ElectoralStatusBadge status={party.electoralStatus} />
            </div>
            <div className="flex flex-wrap gap-2">
              <IntentionBadge classification={party.intention} />
              <ActionStatusBadge classification={party.actionStatus} />
            </div>
            <Link href={`/partis/${party.slug}`} className="text-sm text-accent hover:underline">
              {t('viewProfile')}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
