import { getTranslations } from 'next-intl/server';
import type { Source } from '@/data/types';
import { routing } from '@/i18n/routing';
import { getElections, getLegislation, getNews, getParties } from './queries';
import { electionPath, isoDay, isShownElection } from './freshness';
import { countryName } from './scope';
import { lineOf } from './lines';
import type { SearchEntry } from './search';

/** Names people type that no dictionary of countries gives. */
const SHORT: Record<string, string> = { US: 'USA US', GB: 'UK Grande-Bretagne Great Britain Angleterre England', EU: 'UE EU', NL: 'Hollande Holland', CZ: 'Tchéquie Czechia' };

/**
 * Everything the site search looks through, in one language: profiles, the
 * elections the site shows, laws and news. Written at build time to
 * /<locale>/recherche/index.json, which the search page loads.
 */
export async function searchIndex(locale: string): Promise<SearchEntry[]> {
  const t = await getTranslations({ locale, namespace: 'legislation' });
  const te = await getTranslations({ locale, namespace: 'elections' });
  const tb = await getTranslations({ locale, namespace: 'parties.badge' });
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
  const others = routing.locales.filter((l) => l !== locale);
  // A country is found by its name in either language ("Allemagne", "Germany").
  const where = (codes: readonly string[]) => ({
    countries: [...codes],
    place: codes.map((c) => countryName(c, locale)).join(', '),
  });
  const elsewhere = (codes: readonly string[]) => codes.flatMap((c) => [...others.map((l) => countryName(c, l)), SHORT[c] ?? '']).join(' ');
  const when = (d: string) => ({ date: d, when: date.format(isoDay(d)) });
  const noted = (s?: Source) => s?.note;
  // Excerpts read like the pages: no raw address, percent signs spaced for the language.
  const percent = locale === 'fr' ? '$1\u00A0%' : '$1%';
  const joined = (parts: (string | undefined | null)[]) =>
    parts
      .filter((x): x is string => !!x)
      .map((x) => x.replace(/\s*\(?https?:\/\/[^\s«»]+/g, '').replace(/(\d)[ \u00A0\u202F]?%/g, percent).trim())
      .join('\n');
  const statusLabel = { pouvoir: tb('power'), opposition: tb('opposition'), 'extra-parlementaire': tb('extra') };

  const namesElsewhere = (await Promise.all(others.map((l) => getParties(l)))).flat();
  const [parties, elections, laws, news] = await Promise.all([getParties(locale), getElections(locale), getLegislation(locale), getNews(locale)]);

  return [
    ...parties.map((p) => ({
      kind: 'party' as const,
      href: `/partis/${p.slug}`,
      title: p.name,
      ...where([p.countryCode]),
      note: p.positioning,
      alias: [p.slug.replace(/-/g, ' '), ...namesElsewhere.filter((x) => x.slug === p.slug).map((x) => x.name), elsewhere([p.countryCode]), tb(lineOf(p.intention)), statusLabel[p.electoralStatus]].join(' · '),
      text: joined([
        p.description,
        p.electoralStatusDetail,
        ...p.socialAccounts.map((s) => s.leader),
        noted(p.intention.source),
        noted(p.actionStatus.source),
        ...(p.actionStatusHistory ?? []).map((h) => h.note),
        p.localImplantation?.summary,
        p.europeanRepresentation?.europeanGroup,
        ...(p.electoralHistory ?? []).map((r) => r.government?.summary),
      ]),
    })),
    ...elections.filter(isShownElection).map((e) => ({
      kind: 'election' as const,
      href: electionPath(e),
      title: e.scopeName,
      ...where([e.countryCode]),
      ...when(e.date),
      note: e.status === 'a_venir' ? te('statusUpcoming') : undefined,
      alias: elsewhere([e.countryCode]),
      text: joined([e.result, e.powers]),
    })),
    ...laws.map((l) => ({
      kind: 'law' as const,
      href: `/legislation#${l.id}`,
      title: l.title,
      ...where([l.countryOrLevel]),
      ...when(l.date),
      note: t(`status.${l.status}`),
      alias: elsewhere([l.countryOrLevel]),
      text: joined([l.description, noted(l.source)]),
    })),
    ...news.map((n) => ({
      kind: 'news' as const,
      href: `/actualites#${n.id}`,
      title: n.title,
      ...where(n.countries),
      ...when(n.date),
      alias: elsewhere(n.countries),
      text: joined([n.summary, n.legalStatus]),
    })),
  ];
}
