import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import LocaleSwitcher from './LocaleSwitcher';
import Graticule from './Graticule';

export default function Header() {
  const t = useTranslations('nav');
  const tm = useTranslations('meta');

  // Symmetric, centred masthead over a faint graticule; a double rule below.
  return (
    <header className="relative overflow-hidden border-b-[3px] border-double border-line">
      <Graticule className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 text-accent opacity-[0.08]" />
      <div className="relative mx-auto max-w-6xl px-4 pb-1 pt-5 text-center sm:px-8">
        <Link href="/" className="font-serif text-[1.4rem] font-medium leading-tight sm:text-[1.75rem]">
          {tm('siteName')}
        </Link>
        <nav aria-label={t('mainLabel')} className="smallcaps mt-1 flex flex-wrap items-center justify-center gap-x-6 text-[1.05rem]">
          <Link href="/partis" className="py-2 hover:text-accent sm:py-3">
            {t('parties')}
          </Link>
          <Link href="/elections" className="py-2 hover:text-accent sm:py-3">
            {t('elections')}
          </Link>
          <Link href="/legislation" className="py-2 hover:text-accent sm:py-3">
            {t('legislation')}
          </Link>
          <Link href="/actualites" className="py-2 hover:text-accent sm:py-3">
            {t('news')}
          </Link>
          <Link href="/methodologie" className="py-2 hover:text-accent sm:py-3">
            {t('methodology')}
          </Link>
          <LocaleSwitcher />
        </nav>
      </div>
    </header>
  );
}
