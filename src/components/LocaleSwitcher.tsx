'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';

// Each language names itself, in its own language.
const NATIVE_NAME: Record<string, string> = { fr: 'Français', en: 'English' };

export default function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const other = locale === 'fr' ? 'en' : 'fr';

  // The query (the directory's ?country= filter) is read at click time and
  // kept, which avoids useSearchParams and the Suspense boundary it requires
  // on statically rendered pages.
  const switchLocale = () => {
    const query = Object.fromEntries(new URLSearchParams(window.location.search));
    router.replace({ pathname, query }, { locale: other });
  };

  // WCAG 2.5.3: the accessible name starts with the visible text ("EN"), and
  // `lang` makes screen readers pronounce it in the target language (P6).
  return (
    <button
      type="button"
      lang={other}
      onClick={switchLocale}
      className="uppercase tracking-[0.12em] text-accent hover:underline max-lg:absolute max-lg:right-1 max-lg:top-2 max-lg:h-11 max-lg:w-11 lg:py-3"
      aria-label={`${other.toUpperCase()} — ${NATIVE_NAME[other]}`}
    >
      {other}
    </button>
  );
}
