import type { Election, Party, ResultLevel } from '@/data/types';
import { lineOf, type Line } from './lines';

export type TrackedResult = { party: Party; seats: number; votePercent?: number; line: Line };
export type ChamberResult = { chamber: string; total: number; results: TrackedResult[] };

/** Which result tiers an election can carry. By-elections are left out: one seat says nothing about an assembly. */
const TIERS: Record<Election['level'], ResultLevel[]> = { national: ['national', 'european'], regional: ['regional'], local: ['local'], partial: [] };

/**
 * The tracked parties' seats at an election (lot 5, G5), read from the
 * profiles' own sourced results: same country, same day, same tier and, when
 * the election names its assembly size, the same assembly. Grouped by
 * assembly (a midterm fills two chambers), remigration parties first, then
 * reduction, by seats.
 */
export function trackedResults(e: Election, parties: Party[]): ChamberResult[] {
  if (e.status !== 'resultat_connu' || e.seatsContested) return [];
  const groups = new Map<string, ChamberResult>();
  for (const p of parties) {
    if (p.countryCode !== e.countryCode) continue;
    for (const r of p.electoralHistory ?? []) {
      if (r.date !== e.date || !TIERS[e.level].includes(r.level)) continue;
      if (e.totalSeats && r.totalSeats !== e.totalSeats) continue;
      const key = `${r.chamber ?? r.label}|${r.totalSeats}`;
      const group = groups.get(key) ?? { chamber: r.chamber ?? r.label, total: r.totalSeats, results: [] };
      group.results.push({ party: p, seats: r.seats, votePercent: r.votePercent, line: lineOf(p.intention) });
      groups.set(key, group);
    }
  }
  const rank: Record<Line, number> = { remigration: 0, reduction: 1 };
  return [...groups.values()]
    .map((g) => ({ ...g, results: g.results.sort((a, b) => rank[a.line] - rank[b.line] || b.seats - a.seats) }))
    .sort((a, b) => b.total - a.total);
}
