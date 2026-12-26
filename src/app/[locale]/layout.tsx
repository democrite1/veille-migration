import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE_URL } from '@/lib/metadata';
import { fontVariables } from '../fonts';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t('siteTitle'), template: `%s · ${t('siteName')}` },
    description: t('siteDescription'),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  // Only the texts that components running in the browser display: the whole
  // file (27 KB) used to travel with every page (lot 13, G39).
  const { error, search } = await getMessages();
  const tc = await getTranslations('common');

  return (
    <html lang={locale} className={fontVariables}>
      <body className="min-h-screen">
        <NextIntlClientProvider locale={locale} messages={{ error, search }}>
          <a href="#main-content" className="skip-link">
            {tc('skipLink')}
          </a>
          <Header />
          <main id="main-content" className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
