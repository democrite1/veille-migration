import type { ReactNode } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/metadata';
import TextPage, { TextSection } from '@/components/TextPage';
import { PUBLISHER } from '@/lib/publisher';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return pageMetadata({ locale, path: '/contact', title: t('title'), description: t('intro') });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const tLegal = await getTranslations('legal');
  const missing = tLegal('missing');

  return (
    <TextPage title={t('title')} intro={t('intro')}>
      <TextSection title={t('reportHeading')}>
        <p>
          {t.rich('reportText', {
            email: PUBLISHER.email ?? missing,
            mail: (chunks: ReactNode) =>
              PUBLISHER.email ? (
                <a href={`mailto:${PUBLISHER.email}`} className="link">
                  {chunks}
                </a>
              ) : (
                <span className="font-medium text-accent">{chunks}</span>
              ),
          })}
        </p>
      </TextSection>

      <TextSection title={t('replyHeading')}>
        <p>{t('replyText')}</p>
      </TextSection>

      <Link href="/corrections" className="link">
        {t('journalLink')}
      </Link>
    </TextPage>
  );
}
