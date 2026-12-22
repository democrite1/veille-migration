import { useFormatter, useTranslations } from 'next-intl';
import type { Source } from '@/data/types';
import { isoDay } from '@/lib/freshness';
import { useProse } from '@/lib/prose';

/** Wayback Machine copy closest to the day the source was checked (scripts/archive-sources.ts keeps them). */
const archiveUrl = (url: string, date: string) => `https://web.archive.org/web/${date.replace(/-/g, '')}/${url}`;

/**
 * A cited source: title, check date and archive link, or a short "source not
 * verified" flag whose reason opens on demand (lot 4, F5: the flag stays
 * visible, the technical detail no longer takes over the margin). `refNo`
 * numbers it as a margin note; `hideNote` leaves the source's note out when
 * the page already shows it in the main column.
 */
export default function SourceCite({
  source,
  label,
  refNo,
  hideNote,
}: {
  source: Source;
  label?: string;
  refNo?: number;
  hideNote?: boolean;
}) {
  const t = useTranslations('parties');
  const tc = useTranslations('common');
  const format = useFormatter();
  const prose = useProse();

  return (
    <div className="source-cite">
      {refNo != null ? <span className="num mr-1.5 font-sans text-accent">{refNo}</span> : null}
      {tc('field', { label: label ?? t('source') })}
      <a href={source.url} target="_blank" rel="nofollow noopener noreferrer">
        {source.name}
      </a>
      {source.accessedOn ? (
        <>
          {` (${t('verifiedOn', { date: format.dateTime(isoDay(source.accessedOn), { dateStyle: 'long' }) })} · `}
          <a href={archiveUrl(source.url, source.accessedOn)} target="_blank" rel="nofollow noopener noreferrer">
            {t('archive')}
          </a>
          )
        </>
      ) : (
        <details className="source-unverified">
          <summary>{t('unverified')}</summary>
          <span className="mt-1 block border-l border-dashed border-ochre pl-2">{prose(source.unverified ?? '')}</span>
        </details>
      )}
      {source.note && !hideNote ? <span className="mt-1 block italic">{prose(source.note)}</span> : null}
    </div>
  );
}
