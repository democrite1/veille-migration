/**
 * Dates readers see to judge how current the content is (audit D9): there is
 * no separate edit log, so "updated" means the most recent day a source was
 * checked or a correction was logged.
 */
import { parties } from '@/data/parties';
import { elections } from '@/data/elections';
import { legislation } from '@/data/legislation';
import { news } from '@/data/news';
import { corrections } from '@/data/corrections';

/** Latest `accessedOn` anywhere inside `value`, or null. ISO dates compare as strings. */
export function lastChecked(value: unknown): string | null {
  let max: string | null = null;
  const walk = (v: unknown) => {
    if (!v || typeof v !== 'object') return;
    if (Array.isArray(v)) return v.forEach(walk);
    for (const [k, x] of Object.entries(v)) {
      if (k === 'accessedOn' && typeof x === 'string') max = !max || x > max ? x : max;
      else walk(x);
    }
  };
  walk(value);
  return max;
}

/** Most recent source check or correction across the whole site. */
export const CONTENT_UPDATED: string = [
  lastChecked([parties, elections, legislation, news]),
  ...corrections.map((c) => c.date),
].reduce<string>((max, d) => (d && d > max ? d : max), '');

/** Noon UTC, so the formatted day is the same in every time zone. */
export const isoDay = (d: string) => new Date(`${d}T12:00:00Z`);

/** First day of the month `delta` months away from `iso`'s month. */
export const monthStart = (iso: string, delta: number) => {
  const d = new Date(`${iso.slice(0, 7)}-01T12:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + delta);
  return d.toISOString().slice(0, 10);
};

/**
 * Upcoming elections are shown up to the end of the twelfth month after the
 * last update (lot 5): the coming year, not a 2029 deadline.
 */
export const UPCOMING_UNTIL = monthStart(CONTENT_UPDATED, 13);
export const isShownUpcoming = (e: { status: string; date: string }) => e.status === 'a_venir' && e.date < UPCOMING_UNTIL;
