import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import LocaleSwitcher from './LocaleSwitcher';
import NavLink from './NavLink';
import Graticule from './Graticule';
import SearchIcon from './SearchIcon';

const PAGES = [
  ['/partis', 'parties'],
  ['/elections', 'elections'],
  ['/legislation', 'legislation'],
  ['/actualites', 'news'],
  ['/methodologie', 'methodology'],
] as const;

export default function Header() {
  const t = useTranslations('nav');
  const tm = useTranslations('meta');
  const ts = useTranslations('search');

  // Symmetric, centred masthead over a faint graticule; a double rule below.
  // On a phone the search and the language stand in the corners and the menu
  // holds in two rows: the masthead took a third of the screen (lot 13, G38).
  return (
    <header className="relative overflow-hidden border-b-[3px] border-double border-line">
      <Graticule className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 text-accent opacity-[0.08]" />
      <div className="relative mx-auto max-w-6xl px-4 pb-1 pt-4 text-center sm:px-8 sm:pt-5">
        <Link href="/" className="mx-auto block max-w-[14rem] font-serif text-[1.25rem] font-medium leading-tight sm:inline sm:max-w-none sm:text-[1.75rem]">
          {tm('siteName')}
        </Link>
        <nav aria-label={t('mainLabel')} className="smallcaps mt-1 flex flex-wrap items-center justify-center gap-x-4 text-[0.98rem] sm:gap-x-6 sm:text-[1.05rem]">
          {PAGES.map(([href, key]) => (
            <NavLink key={href} href={href}>
              {key === 'parties' ? (
                <>
                  <span className="sm:hidden">{t('partiesShort')}</span>
                  <span className="hidden sm:inline">{t('parties')}</span>
                </>
              ) : (
                t(key)
              )}
            </NavLink>
          ))}
          <NavLink href="/recherche" className="inline-flex items-center justify-center gap-2 max-sm:absolute max-sm:left-1 max-sm:top-2 max-sm:h-11 max-sm:w-11 max-sm:text-accent">
            <SearchIcon />
            <span className="max-sm:sr-only">{ts('open')}</span>
          </NavLink>
          <LocaleSwitcher />
        </nav>
      </div>
    </header>
  );
}
