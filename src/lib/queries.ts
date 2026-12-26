import type { Election, Legislation, NewsItem, Party } from '@/data/types';
import { parties } from '@/data/parties';
import { elections } from '@/data/elections';
import { legislation } from '@/data/legislation';
import { news } from '@/data/news';
import { corrections, type Correction } from '@/data/corrections';
import { localize } from '@/data/i18n';
import { typesetAll } from './typeset';

/**
 * Data access for every page, read from the repository at build time.
 *
 * Until October 2026 these functions queried Supabase on each request. When
 * the free-tier project was paused for inactivity, its domain stopped
 * resolving and the party directory returned HTTP 500 in production. The
 * files in src/data are the editorial source of truth anyway — Supabase only
 * ever held a copy pushed by scripts/seed-supabase.ts — so the site now reads
 * them directly: no database on the request path, nothing to pause, and a
 * data change ships with the deployment that carries it.
 *
 * The functions stay async and keep their signatures so pages are unchanged.
 */

const byDateDesc = <T extends { date: string }>(a: T, b: T) => b.date.localeCompare(a.date);

// Content is French in src/data; locale 'en' swaps in the English translation
// (P2) and 'fr' gets its no-break spaces (G34). The files never change while
// the site runs, so each list is prepared once per language.
function prepared<T>(value: T, arrange: (value: T, locale: string) => T = (v) => v): (locale?: string) => T {
  const byLocale = new Map<string, T>();
  return (locale = 'fr') => {
    if (!byLocale.has(locale)) byLocale.set(locale, arrange(typesetAll(localize(value, locale), locale), locale));
    return byLocale.get(locale)!;
  };
}
// Alphabetical in each language: a few names are not the same in both (G42).
const shownParties = prepared<Party[]>(
  parties.map((p) => (p.electoralHistory ? { ...p, electoralHistory: [...p.electoralHistory].sort(byDateDesc) } : p)),
  (list, locale) => [...list].sort((a, b) => a.name.localeCompare(b.name, locale)),
);
const shownElections = prepared<Election[]>([...elections].sort(byDateDesc));
const shownLegislation = prepared<Legislation[]>([...legislation].sort(byDateDesc));
const shownNews = prepared<NewsItem[]>([...news].sort(byDateDesc));
const shownCorrections = prepared<Correction[]>([...corrections].sort(byDateDesc));

export async function getParties(locale = 'fr'): Promise<Party[]> {
  return shownParties(locale);
}

export async function getPartyBySlug(slug: string, locale = 'fr'): Promise<Party | undefined> {
  return shownParties(locale).find((p) => p.slug === slug);
}

export async function getElections(locale = 'fr'): Promise<Election[]> {
  return shownElections(locale);
}

export async function getLegislation(locale = 'fr'): Promise<Legislation[]> {
  return shownLegislation(locale);
}

export async function getNews(locale = 'fr'): Promise<NewsItem[]> {
  return shownNews(locale);
}

/** The corrections journal, newest first; each summary is written in both languages. */
export async function getCorrections(locale = 'fr'): Promise<Correction[]> {
  return shownCorrections(locale);
}
