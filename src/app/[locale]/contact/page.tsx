import type { ReactNode } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/metadata';
import PageHeader from '@/components/PageHeader';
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
    <div className="space-y-8">
      <PageHeader title={t('title')} intro={t('intro')} />

      <section className="card space-y-2">
        <h2 className="h-section mb-2">{t('reportHeading')}</h2>
        <p className="text-sm">
          {t.rich('reportText', {
            email: PUBLISHER.email ?? missing,
            mail: (chunks: ReactNode) =>
              PUBLISHER.email ? (
                <a href={`mailto:${PUBLISHER.email}`} className="text-accent underline">
                  {chunks}
                </a>
              ) : (
                <span className="font-medium text-accent">{chunks}</span>
              ),
          })}
        </p>
      </section>

      <section className="card space-y-2">
        <h2 className="h-section mb-2">{t('replyHeading')}</h2>
        <p className="text-sm">{t('replyText')}</p>
      </section>

      <Link href="/corrections" className="text-sm font-medium hover:text-accent">
        {t('journalLink')}
      </Link>
    </div>
  );
}
