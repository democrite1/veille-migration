'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations('error');

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="page-head">
      <h1 className="h-page">{t('title')}</h1>
      <p className="mx-auto mt-3 max-w-measure text-[1.05rem]">{t('text')}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2">
        <button type="button" onClick={reset} className="link">
          {t('retry')}
        </button>
        <Link href="/contact" className="link">
          {t('report')}
        </Link>
      </div>
    </div>
  );
}
