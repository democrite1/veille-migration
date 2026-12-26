import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Classification } from '@/data/types';
import { LINE_BG, lineOf } from '@/lib/lines';
import type { FilterKey } from '@/lib/partyFilters';

/**
 * Classification badges (lot 4, F1). Each one names its criterion before its
 * value ("Intention : remigration"), so a reader landing on a profile does not
 * need the legend on the home page. Told apart by label and shape, never by
 * the swatch alone; `title` gives a one-line definition, and the methodology's
 * grid (/methodologie#grille) gives the full rule.
 *
 * Lot 5 (G2): every badge links to the directory filtered on its value, so
 * "Intention : remigration" opens the list of all the parties classed so.
 */
function Badge({
  style,
  criterion,
  value,
  help,
  struck,
  swatch,
  filter,
}: {
  style: string;
  criterion: string;
  value: string;
  help: string;
  struck?: boolean;
  swatch?: string;
  filter: [FilterKey, string];
}) {
  const t = useTranslations('parties.badge');
  return (
    <Link href={{ pathname: '/partis', query: { [filter[0]]: filter[1] } }} className={`badge badge-link ${style}`} title={help}>
      {swatch ? <span aria-hidden="true" className={`badge-swatch ${swatch}`} /> : null}
      <span className="badge-key">{criterion}</span>
      <span className={struck ? 'line-through decoration-1' : undefined}>{value}</span>
      <span className="sr-only"> — {t('seeAll')}</span>
    </Link>
  );
}

export function IntentionBadge({ classification }: { classification: Pick<Classification, 'tag'> }) {
  const t = useTranslations('parties.badge');
  const line = lineOf(classification);
  return (
    <Badge
      style={line === 'remigration' ? 'badge-remigration' : 'badge-reduction'}
      criterion={t('intention')}
      value={line === 'remigration' ? t('remigration') : t('reduction')}
      help={t('intentionHelp')}
      swatch={LINE_BG[line]}
      filter={['intention', line]}
    />
  );
}

export function ActionStatusBadge({ classification }: { classification: Pick<Classification, 'tag'> }) {
  const t = useTranslations('parties.badge');
  const tag = classification.tag;
  const [style, value] =
    tag === 'mesures_concretes'
      ? ['badge-mesures', t('measures')]
      : tag === 'mesures_concretes_abrogee'
        ? ['badge-mesures-abrogee', t('measuresRepealed')]
        : ['badge-programme', t('programme')];
  return (
    <Badge
      style={style}
      criterion={t('action')}
      value={value}
      help={t('actionHelp')}
      struck={tag === 'mesures_concretes_abrogee'}
      filter={['action', tag === 'mesures_concretes' || tag === 'mesures_concretes_abrogee' ? tag : 'programme']}
    />
  );
}

export function ElectoralStatusBadge({ status }: { status: 'pouvoir' | 'opposition' | 'extra-parlementaire' }) {
  const t = useTranslations('parties.badge');
  const value = status === 'pouvoir' ? t('power') : status === 'opposition' ? t('opposition') : t('extra');
  return <Badge style="badge-status" criterion={t('status')} value={value} help={t('statusHelp')} filter={['status', status]} />;
}
