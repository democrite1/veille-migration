import type { Party } from '@/data/types';
import { lineOf } from './lines';

/**
 * Directory filters (lot 5, G2): every badge on the site links to the list of
 * the parties that share it. Values are the data's own tags; anything else in
 * the address is ignored rather than producing an empty list.
 */
export const FILTER_VALUES = {
  intention: ['remigration', 'reduction'],
  action: ['programme', 'mesures_concretes', 'mesures_concretes_abrogee'],
  status: ['pouvoir', 'opposition', 'extra-parlementaire'],
} as const;

export type FilterKey = keyof typeof FILTER_VALUES;
export type PartyFilters = { country?: string } & { [K in FilterKey]?: (typeof FILTER_VALUES)[K][number] };

const pick = <K extends FilterKey>(key: K, raw: unknown) =>
  typeof raw === 'string' && (FILTER_VALUES[key] as readonly string[]).includes(raw) ? (raw as (typeof FILTER_VALUES)[K][number]) : undefined;

export function readFilters(params: Record<string, string | string[] | undefined>): PartyFilters {
  const country = typeof params.country === 'string' && /^[A-Z]{2}$/.test(params.country) ? params.country : undefined;
  return { country, intention: pick('intention', params.intention), action: pick('action', params.action), status: pick('status', params.status) };
}

export function matches(p: Party, f: PartyFilters): boolean {
  return (
    (!f.country || p.countryCode === f.country) &&
    (!f.intention || lineOf(p.intention) === f.intention) &&
    (!f.action || p.actionStatus.tag === f.action) &&
    (!f.status || p.electoralStatus === f.status)
  );
}

/** Query for a link: the current filters with some changed (undefined removes one). */
export function withFilters(current: PartyFilters, change: PartyFilters): Record<string, string> {
  const next: Record<string, string | undefined> = { ...current, ...change };
  return Object.fromEntries(Object.entries(next).filter((e): e is [string, string] => !!e[1]));
}
