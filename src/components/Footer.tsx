import { useFormatter, useTranslations } from 'next-intl';
import NavLink from './NavLink';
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
          <NavLink href="/a-propos">{t('about')}</NavLink>
          <NavLink href="/mentions-legales">{t('legal')}</NavLink>
          <NavLink href="/confidentialite">{t('privacy')}</NavLink>
          <NavLink href="/contact">{t('contact')}</NavLink>
          <NavLink href="/corrections">{t('corrections')}</NavLink>
          {donate ? (
            <a href={donate} className="nav-link">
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
