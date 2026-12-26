import { getTranslations, setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import TextPage, { TextSection } from '@/components/TextPage';
import { HOST, PUBLISHER, isNamed } from '@/lib/publisher';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legal' });
  return pageMetadata({ locale, path: '/mentions-legales', title: t('title'), description: t('lawText') });
}

export default async function LegalNoticePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('legal');

  return (
    <TextPage title={t('title')}>
      <TextSection title={t('publisherHeading')}>
        <p>
          {isNamed()
            ? t('publisherNamed', { name: PUBLISHER.name!, address: PUBLISHER.address!, phone: PUBLISHER.phone! })
            : t('publisherText')}
        </p>
      </TextSection>

      <TextSection title={t('contactHeading')}>
        <p>
          {PUBLISHER.email ? (
            <a href={`mailto:${PUBLISHER.email}`} className="link">
              {PUBLISHER.email}
            </a>
          ) : (
            <span className="font-medium text-accent">{t('missing')}</span>
          )}
        </p>
      </TextSection>

      <TextSection title={t('hostHeading')}>
        <p>{t('hostText', { name: HOST.name, address: HOST.address })}</p>
      </TextSection>

      <p className="text-muted">{t('lawText')}</p>
    </TextPage>
  );
}
