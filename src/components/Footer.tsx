import { useFormatter, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { CONTENT_UPDATED, isoDay } from '@/lib/freshness';
import { donationUrl } from '@/lib/publisher';

export default function Footer() {
  const t = useTranslations('footer');
  const format = useFormatter();
  const donate = donationUrl();

  return (
    <footer className="rule-double mt-8">
      <div className="mx-auto max-w-6xl space-y-2 px-4 py-8 text-center text-sm text-muted sm:px-8">
        <nav aria-label={t('legal')} className="smallcaps flex flex-wrap justify-center gap-x-6 text-[1rem] text-ink">
          <Link href="/a-propos" className="py-2.5 hover:text-accent">
            {t('about')}
          </Link>
          <Link href="/mentions-legales" className="py-2.5 hover:text-accent">
            {t('legal')}
          </Link>
          <Link href="/confidentialite" className="py-2.5 hover:text-accent">
            {t('privacy')}
          </Link>
          <Link href="/contact" className="py-2.5 hover:text-accent">
            {t('contact')}
          </Link>
          <Link href="/corrections" className="py-2.5 hover:text-accent">
            {t('corrections')}
          </Link>
          {donate ? (
            <a href={donate} className="py-2.5 hover:text-accent">
              {t('donate')}
            </a>
          ) : null}
        </nav>
        <p>{t('updated', { date: format.dateTime(isoDay(CONTENT_UPDATED), { dateStyle: 'long' }) })}</p>
        <p className="mx-auto max-w-measure">{t('sources')}</p>
        <p className="mx-auto max-w-measure">{t('notice')}</p>
      </div>
    </footer>
  );
}
