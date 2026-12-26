import type { ReactNode } from 'react';
import { useFormatter, useLocale } from 'next-intl';
import type { Election } from '@/data/types';
import { isoDay, monthStart } from '@/lib/freshness';
import { countryName } from '@/lib/scope';
import TimelineScroll from './TimelineScroll';

const W = 1000;
const H = 300; // the lanes' figure
const day = (iso: string) => isoDay(iso).getTime();

function Dot({ x, y, upcoming }: { x: number; y: number; upcoming: boolean }) {
  return upcoming ? (
    <circle cx={x} cy={y} r={4.5} className="fill-paper stroke-ochre" strokeWidth={2} />
  ) : (
    <circle cx={x} cy={y} r={5} className="fill-accent" />
  );
}

/**
 * Each dot links to its election in the list of the elections page (lot 5,
 * G4), with a native tooltip naming it; the invisible ring around it makes
 * the target larger than the mark.
 */
function DotLink({ e, x, y, children }: { e: Election; x: number; y: number; children?: ReactNode }) {
  const format = useFormatter();
  const locale = useLocale();
  const name = `${countryName(e.countryCode, locale)} — ${e.scopeName} — ${format.dateTime(isoDay(e.date), { dateStyle: 'long' })}`;
  return (
    <a href={`/${locale}/elections${e.status === 'a_venir' ? '?show=upcoming' : ''}#${e.id}`} className="timeline-dot">
      <title>{name}</title>
      <circle cx={x} cy={y} r={11} fill="transparent" />
      <Dot x={x} y={y} upcoming={e.status === 'a_venir'} />
      {children}
    </a>
  );
}

/**
 * A rolling window on a single axis (home page, Fig. 2; lot 5, G4): from the
 * start of the month six months before `today` to the end of the month
 * twelve months after, so the figure always shows what is coming rather
 * than a calendar year that may be nearly over. One dot per election,
 * labelled with its country code; elections close in time are stacked.
 */
export function WindowTimeline({ elections, today, label }: { elections: Election[]; today: string; label: string }) {
  const format = useFormatter();
  const from = monthStart(today, -6);
  const to = monthStart(today, 13);
  const start = day(from);
  const span = day(to) - start;
  const x = (iso: string) => 20 + 960 * ((day(iso) - start) / span);
  // Each dot takes the lowest row where no other dot (and its code label,
  // about 30 units wide) sits within reach.
  const placed: { x: number; level: number }[] = [];
  const dots = [...elections]
    .filter((e) => e.date >= from && e.date < to)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => {
      const px = x(e.date);
      let level = 0;
      while (placed.some((q) => q.level === level && Math.abs(q.x - px) < 34)) level++;
      placed.push({ x: px, level });
      return { e, x: px, y: 172 - level * 17 };
    });
  const top = Math.min(150, ...dots.map((d) => d.y)) - 22;
  const months = Array.from({ length: 19 }, (_, i) => {
    const iso = monthStart(from, i);
    const next = monthStart(from, i + 1);
    const january = iso.slice(5, 7) === '01';
    return { iso, x: x(iso), mid: (x(iso) + x(next)) / 2, january, label: format.dateTime(isoDay(iso), { month: 'narrow' }) };
  });

  return (
    <TimelineScroll at={x(today) / W} anchor={0.4}>
      <svg role="img" aria-label={label} viewBox={`0 ${top} ${W} ${234 - top}`} className="block h-auto w-full min-w-[47.5rem]">
        <line x1={20} y1={186} x2={980} y2={186} className="stroke-ink" />
        {months.map((m) => (
          <g key={m.iso}>
            <line x1={m.x} y1={m.january ? 176 : 182} x2={m.x} y2={190} className="stroke-ink" />
            <text x={m.mid} y={206} textAnchor="middle" className="fill-muted font-sans text-[12px]">
              {m.label}
            </text>
            {m.january || m.iso === from ? (
              <text x={m.x + 2} y={224} className="fill-ink font-mono text-[11px]">
                {m.iso.slice(0, 4)}
              </text>
            ) : null}
          </g>
        ))}
        <g>
          <line x1={x(today)} y1={top + 18} x2={x(today)} y2={186} strokeDasharray="3 3" className="stroke-muted" />
          <text x={x(today)} y={top + 12} textAnchor="middle" className="fill-muted font-mono text-[11px]">
            {format.dateTime(isoDay(today), { day: 'numeric', month: 'short' })}
          </text>
        </g>
        {dots.map((d) => (
          <DotLink key={d.e.id} e={d.e} x={d.x} y={d.y}>
            <text x={d.x + 8} y={d.y + 4} className="fill-ink font-mono text-[10px]">
              {d.e.countryCode}
            </text>
          </DotLink>
        ))}
      </svg>
    </TimelineScroll>
  );
}

const LANES = ['national', 'regional', 'local', 'partial'] as const;

/**
 * Every election on four lanes by level (elections page, Fig. 1), with one
 * tick per calendar year from the first election to the last.
 */
export function LaneTimeline({
  elections,
  today,
  label,
  laneLabels,
}: {
  elections: Election[];
  today: string;
  label: string;
  laneLabels: Record<(typeof LANES)[number], string>;
}) {
  const format = useFormatter();
  const years = elections.map((e) => Number(e.date.slice(0, 4)));
  const first = Math.min(...years);
  const last = Math.max(...years) + 1;
  const start = day(`${first}-01-01`);
  const span = day(`${last}-01-01`) - start;
  const x = (iso: string) => 145 + 835 * ((day(iso) - start) / span);
  const laneY = { national: 60, regional: 120, local: 180, partial: 232 };
  const placed: Record<string, number[]> = { national: [], regional: [], local: [], partial: [] };
  const dots = [...elections]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => {
      const px = x(e.date);
      const k = placed[e.level].filter((q) => Math.abs(q - px) < 9).length;
      placed[e.level].push(px);
      const offset = k === 0 ? 0 : (k % 2 === 1 ? -1 : 1) * Math.ceil(k / 2) * 10;
      return { e, x: px, y: laneY[e.level] + offset };
    });
  const yearTicks = Array.from({ length: last - first }, (_, i) => first + i).map((y) => ({
    y,
    x: x(`${y}-01-01`),
    mid: (x(`${y}-01-01`) + x(`${y + 1}-01-01`)) / 2,
  }));

  const inLane = (lane: (typeof LANES)[number]) => elections.filter((e) => e.level === lane).length;

  return (
    <div className="relative">
      <TimelineScroll at={x(today) / W} anchor={0.55}>
        <svg role="img" aria-label={label} viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full min-w-[47.5rem]">
          {LANES.map((lane) => (
            <g key={lane}>
              <line x1={140} y1={laneY[lane]} x2={985} y2={laneY[lane]} className="stroke-line" />
              <text x={10} y={laneY[lane] + 4} className="fill-ink font-sans text-[13px] max-lg:hidden">
                {laneLabels[lane]}
              </text>
              <text x={128} y={laneY[lane] + 4} textAnchor="end" className="num fill-muted font-sans text-[12px] max-lg:hidden">
                {inLane(lane)}
              </text>
            </g>
          ))}
          <line x1={140} y1={262} x2={985} y2={262} className="stroke-ink" />
          {yearTicks.map((t) => (
            <g key={t.y}>
              <line x1={t.x} y1={258} x2={t.x} y2={268} className="stroke-ink" />
              <text x={t.mid} y={286} textAnchor="middle" className="fill-muted font-mono text-[12px]">
                {t.y}
              </text>
            </g>
          ))}
          <line x1={x(today)} y1={20} x2={x(today)} y2={262} strokeDasharray="3 3" className="stroke-muted" />
          <text x={x(today)} y={14} textAnchor="middle" className="fill-muted font-mono text-[11px]">
            {format.dateTime(isoDay(today), { dateStyle: 'medium' })}
          </text>
          {dots.map((d) => (
            <DotLink key={d.e.id} e={d.e} x={d.x} y={d.y} />
          ))}
        </svg>
      </TimelineScroll>
      {/* Where the figure scrolls, the names of the lanes stay in place. */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-px left-0 top-px w-[5.25rem] border-r border-line bg-paper font-sans text-xs leading-tight lg:hidden">
        {LANES.map((lane) => (
          <p key={lane} className="absolute left-0 -translate-y-1/2" style={{ top: `${(laneY[lane] / H) * 100}%` }}>
            {laneLabels[lane]}
            <span className="num block text-muted">{inLane(lane)}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

/** The two dot shapes, for legends. */
export function DotKey({ upcoming }: { upcoming: boolean }) {
  return (
    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
      <Dot x={6} y={6} upcoming={upcoming} />
    </svg>
  );
}
