import type { CSSProperties } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { EUROPE_TILES, OUTSIDE_TILES } from '@/lib/cartogram';
import { countryName } from '@/lib/scope';

// Shade by number of party profiles; a dashed outline marks a country in
// scope with none yet. Colours come from the theme tokens (globals.css).
function tileStyle(n: number): CSSProperties {
  if (n === 0) return { border: '1px dashed rgb(var(--muted))' };
  const level = Math.min(n, 3);
  return {
    background: `rgb(var(--tile-${level}))`,
    color: level === 3 ? 'rgb(var(--on-tile-3))' : 'rgb(var(--ink))',
  };
}

function Grid({ tiles, counts, rows }: { tiles: Record<string, [number, number]>; counts: Record<string, number>; rows: number }) {
  const locale = useLocale();
  return (
    <ul className="grid list-none grid-cols-8 gap-1 p-0" style={{ gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}>
      {Object.entries(tiles).map(([cc, [col, row]]) => {
        const n = counts[cc] ?? 0;
        return (
          <li
            key={cc}
            title={countryName(cc, locale)}
            className="flex aspect-square flex-col items-center justify-center font-mono text-[0.62rem] leading-tight"
            style={{ gridColumn: col, gridRow: row, ...tileStyle(n) }}
          >
            <span className="font-medium">{cc}</span>
            <span className="num font-sans">{n || '—'}</span>
            <span className="sr-only">{countryName(cc, locale)}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Fig. 1 of the home page: party profiles per country in scope. */
export default function Cartogram({ counts }: { counts: Record<string, number> }) {
  const t = useTranslations('home');
  return (
    <figure className="m-0 w-full max-w-[30rem]">
      <Grid tiles={EUROPE_TILES} counts={counts} rows={7} />
      <p className="smallcaps mb-1.5 mt-4 text-sm text-muted">{t('mapOutside')}</p>
      <Grid tiles={OUTSIDE_TILES} counts={counts} rows={1} />
      <div className="legend mt-4">
        <span>{t('mapLegend')}</span>
        {[1, 2, 3].map((n) => (
          <span key={n} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="inline-block h-3.5 w-3.5" style={tileStyle(n)} />
            {n === 3 ? t('mapThreePlus') : n}
          </span>
        ))}
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="inline-block h-3 w-3" style={tileStyle(0)} />
          {t('mapNone')}
        </span>
      </div>
      <figcaption className="fig-caption">{t('mapCaption')}</figcaption>
    </figure>
  );
}
