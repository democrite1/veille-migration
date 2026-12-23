import { useTranslations } from 'next-intl';
import type { Classification } from '@/data/types';
import { LINE_BG } from '@/lib/lines';

/**
 * Classification badges (lot 4, F1). Each one names its criterion before its
 * value ("Intention : remigration"), so a reader landing on a profile does not
 * need the legend on the home page. One neutral tint, told apart by label and
 * shape; `title` gives a one-line definition, and the methodology's grid
 * (/methodologie#grille) gives the full rule.
 */
function Badge({ style, criterion, value, help, struck, swatch }: { style: string; criterion: string; value: string; help: string; struck?: boolean; swatch?: string }) {
  return (
    <span className={`badge ${style}`} title={help}>
      {swatch ? <span aria-hidden="true" className={`badge-swatch ${swatch}`} /> : null}
      <span className="badge-key">{criterion}</span>
      <span className={struck ? 'line-through decoration-1' : undefined}>{value}</span>
    </span>
  );
}

export function IntentionBadge({ classification }: { classification: Pick<Classification, 'tag'> }) {
  const t = useTranslations('parties.badge');
  const isRemigration = classification.tag === 'remigration';
  return (
    <Badge
      style={isRemigration ? 'badge-remigration' : 'badge-reduction'}
      criterion={t('intention')}
      value={isRemigration ? t('remigration') : t('reduction')}
      help={t('intentionHelp')}
      swatch={LINE_BG[isRemigration ? 'remigration' : 'reduction']}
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
  return <Badge style={style} criterion={t('action')} value={value} help={t('actionHelp')} struck={tag === 'mesures_concretes_abrogee'} />;
}

export function ElectoralStatusBadge({ status }: { status: 'pouvoir' | 'opposition' | 'extra-parlementaire' }) {
  const t = useTranslations('parties.badge');
  const value = status === 'pouvoir' ? t('power') : status === 'opposition' ? t('opposition') : t('extra');
  return <Badge style="badge-status" criterion={t('status')} value={value} help={t('statusHelp')} />;
}
