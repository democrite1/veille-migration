import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/metadata';
import TextPage, { TextSection } from '@/components/TextPage';
import { HOST, donationUrl } from '@/lib/publisher';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privacy' });
  return pageMetadata({ locale, path: '/confidentialite', title: t('title'), description: t('intro') });
}

// What a visit processes (audit J3): host logs, the session language cookie,
// and nothing sent to third parties since the flags are served locally.
export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('privacy');

  return (
    <TextPage title={t('title')} intro={t('intro')}>
      <TextSection title={t('hostTitle')}>
        <p>{t('host', { host: HOST.name })}</p>
        <a href={HOST.source} target="_blank" rel="nofollow noopener noreferrer" className="link">
          {t('hostLink')}
        </a>
      </TextSection>

      <TextSection title={t('cookieTitle')}>
        <p>{t('cookie')}</p>
      </TextSection>

      <TextSection title={t('thirdTitle')}>
        <p>{t('third')}</p>
      </TextSection>

      <TextSection title={t('contactTitle')}>
        <p>{t('contact')}</p>
        {donationUrl() ? <p>{t('donations')}</p> : null}
        <Link href="/contact" className="link">
          {t('contactLink')}
        </Link>
      </TextSection>
    </TextPage>
  );
}
