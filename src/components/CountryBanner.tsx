import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import FlagIcon from './FlagIcon';

/**
 * Breadcrumb above a party profile: directory › flag and country. Both steps
 * are links (lot 4, F7): the directory, and the directory filtered on the
 * party's country. Deliberately bare since the October 2026 audit (decision
 * 4): no editorial tagline, no decorative motif, not sticky at any width
 * (P7). Lot 3 sets it as a small-caps kicker.
 */
export default function CountryBanner({ countryCode, countryLabel }: { countryCode: string; countryLabel: string }) {
  const t = useTranslations('parties');
  const tn = useTranslations('nav');
  const link = 'underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent';

  return (
    <nav aria-label={t('breadcrumb')} className="kicker text-[1.05rem]">
      <ol className="m-0 flex list-none flex-wrap items-center justify-center gap-x-2 p-0">
        <li>
          <Link href="/partis" className={link}>
            {tn('parties')}
          </Link>
        </li>
        <li aria-hidden="true">›</li>
        <li className="inline-flex items-center gap-2">
          <FlagIcon countryCode={countryCode} className="h-3.5 w-auto rounded-[1px] border border-line" />
          <Link href={{ pathname: '/partis', query: { country: countryCode } }} className={link}>
            {countryLabel}
          </Link>
        </li>
      </ol>
    </nav>
  );
}
