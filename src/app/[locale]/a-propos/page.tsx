import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/metadata';
import TextPage, { TextSection } from '@/components/TextPage';
import { PUBLISHER, donationUrl, isNamed } from '@/lib/publisher';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return pageMetadata({ locale, path: '/a-propos', title: t('title'), description: t('intro') });
}

// Who publishes the site, how it is funded and what inclusion means (audit E12).
export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const donate = donationUrl();

  return (
    <TextPage title={t('title')} intro={t('intro')}>
      <TextSection title={t('publisherTitle')}>
        <p>{isNamed() ? t('publisherNamed', { name: PUBLISHER.name! }) : t('publisherAnonymous')}</p>
        <Link href="/mentions-legales" className="link">
          {t('legalLink')}
        </Link>
      </TextSection>

      <TextSection title={t('fundingTitle')}>
        <p>{donate ? t('fundingDonations') : t('fundingNone')}</p>
        {donate ? (
          <a href={donate} className="link">
            {t('donate')}
          </a>
        ) : null}
      </TextSection>

      <TextSection title={t('independenceTitle')}>
        <p>{t('independence')}</p>
      </TextSection>

      <TextSection title={t('inclusionTitle')}>
        <p>{t('inclusion')}</p>
        <Link href="/methodologie" className="link">
          {t('methodologyLink')}
        </Link>
      </TextSection>

      <TextSection title={t('correctionsTitle')}>
        <p>{t('corrections')}</p>
        <p className="flex flex-wrap gap-x-6">
          <Link href="/corrections" className="link">
            {t('correctionsLink')}
          </Link>
          <Link href="/contact" className="link">
            {t('contactLink')}
          </Link>
        </p>
      </TextSection>
    </TextPage>
  );
}
