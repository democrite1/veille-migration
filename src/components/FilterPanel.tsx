import type { ComponentProps, ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { countryName } from '@/lib/scope';
import FlagIcon from './FlagIcon';

/**
 * A row of filters above a list. On a wide screen the choices always show; on
 * a phone they stay folded under one line that names the current choice
 * (lot 13, G37: the directory began with some fifteen rows of buttons). The
 * fold is a native <details> placed before the choices, which the style sheet
 * hides while it is closed: no script, and each choice is written once.
 */
export default function FilterPanel({ label, name, value, foldKey, children }: { label: string; name: string; value: ReactNode; foldKey?: string; children: ReactNode }) {
  const tc = useTranslations('common');
  return (
    <div>
      {/* A new key closes the panel again once a choice is made. */}
      <details key={foldKey} className="filter-toggle">
        <summary>
          <span>
            <span className="text-muted">{tc('field', { label })}</span>
            {value}
          </span>
        </summary>
      </details>
      <nav aria-label={name} className="filter-choices">
        {children}
      </nav>
    </div>
  );
}

/** Country choice, shared by the directory, the elections, the laws and the news. */
export function CountryFilter({
  countries,
  current,
  href,
}: {
  /** Codes to offer, each with the number of entries it keeps, when worth showing. */
  countries: { code: string; count?: number }[];
  current?: string;
  /** Address of the list for one country, or for all of them. */
  href: (code?: string) => ComponentProps<typeof Link>['href'];
}) {
  const t = useTranslations('parties');
  const locale = useLocale();
  const sorted = countries
    .map((c) => ({ ...c, name: countryName(c.code, locale) }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));
  const flagged = (code: string) => (
    <>
      <FlagIcon countryCode={code} className="h-3.5 w-auto rounded-[1px]" /> {countryName(code, locale)}
    </>
  );

  return (
    <FilterPanel
      label={t('filterCountry')}
      name={t('filterCountries')}
      foldKey={current ?? 'all'}
      value={current ? <span className="inline-flex items-center gap-1.5">{flagged(current)}</span> : t('filterAll').toLowerCase()}
    >
      <Link href={href()} scroll={false} className={`chip ${current ? '' : 'chip-active'}`} aria-current={current ? undefined : 'true'}>
        {t('filterAll')}
      </Link>
      {sorted.map(({ code, count }) => {
        const on = code === current;
        return (
          <Link key={code} href={href(on ? undefined : code)} scroll={false} className={`chip ${on ? 'chip-active' : ''}`} aria-current={on ? 'true' : undefined}>
            {flagged(code)}
            {count != null ? <span className={`num ${on ? '' : 'text-muted'}`}>{count}</span> : null}
          </Link>
        );
      })}
    </FilterPanel>
  );
}
