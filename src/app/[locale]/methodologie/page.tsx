import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/metadata';
import { parties } from '@/data/parties';
import { SCOPE, countryName } from '@/lib/scope';
import TextPage, { TextSection } from '@/components/TextPage';
import { SOURCE_KINDS, classificationBasis, sourceBreakdown, type ClassificationBasis } from '@/lib/sourceStats';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'methodology' });
  return pageMetadata({ locale, path: '/methodologie', title: t('title'), description: t('intro') });
}

export default async function MethodologyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <MethodologyPageInner />;
}

const BASES: ClassificationBasis[] = ['popuList', 'parlGov', 'secondary', 'programme'];

// Everything below that counts something is computed from src/data at build
// time, so the page describes what the site actually does (audit E9).
function MethodologyPageInner() {
  const t = useTranslations('methodology');
  const format = useFormatter();
  const locale = useLocale();
  const strong = (chunks: ReactNode) => <strong>{chunks}</strong>;

  const covered = new Set<string>(parties.map((p) => p.countryCode));
  const missing = SCOPE.filter((c) => !covered.has(c))
    .map((c) => countryName(c, locale))
    .sort((a, b) => a.localeCompare(b, locale));

  const byBasis = new Map<ClassificationBasis, string[]>(BASES.map((b) => [b, []]));
  for (const p of parties) byBasis.get(classificationBasis(p))!.push(p.name);

  const sources = sourceBreakdown();

  return (
    <TextPage title={t('title')} intro={t('intro')}>
      <TextSection title={t('scope.title')}>
        <p>{t('scope.text')}</p>
        <p>
          {t('scope.covered', { count: SCOPE.filter((c) => covered.has(c)).length, missing: format.list(missing) })}
        </p>
      </TextSection>

      <TextSection title={t('directory.title')}>
        <p>{t('directory.criteria')}</p>
        <p>{t('directory.notJudgment')}</p>
        <p>{t('directory.basesIntro', { count: parties.length })}</p>
        <ul className="list-disc space-y-1 pl-5">
          {BASES.filter((b) => byBasis.get(b)!.length).map((b) => {
            const names = byBasis.get(b)!;
            return <li key={b}>{t(`directory.basis.${b}`, { count: names.length, names: format.list(names) })}</li>;
          })}
        </ul>
      </TextSection>

      <TextSection id="grille" title={t('grid.title')}>
        <p className="font-semibold">{t('grid.axis1Title')}</p>
        <p>{t.rich('grid.axis1', { strong })}</p>
        <p className="font-semibold">{t('grid.axis2Title')}</p>
        <p>{t.rich('grid.axis2', { strong })}</p>
        <p>{t('grid.registers')}</p>
      </TextSection>

      <TextSection title={t('sources.title')}>
        <p>{t('sources.preference')}</p>
        <p>{t('sources.breakdownIntro', { total: sources.total })}</p>
        <ul className="list-disc space-y-1 pl-5">
          {SOURCE_KINDS.map((k) => (
            <li key={k}>
              {t('sources.kindLine', {
                label: t(`sources.kind.${k}`),
                count: sources.counts[k],
                percent: format.number(sources.counts[k] / sources.total, { style: 'percent' }),
              })}
            </li>
          ))}
        </ul>
        <p>{t('sources.dates', { count: sources.unverified })}</p>
        <p>{t('sources.seats')}</p>
      </TextSection>

      <TextSection title={t('corrections.title')}>
        <p>{t('corrections.text')}</p>
        <p>{t('corrections.report')}</p>
        <p className="flex flex-wrap gap-x-6">
          <Link href="/corrections" className="link">{t('corrections.log')}</Link>
          <Link href="/contact" className="link">{t('corrections.contact')}</Link>
        </p>
      </TextSection>

      <TextSection title={t('charter.title')}>
        <p>{t('charter.intro')}</p>
        <ul className="list-disc space-y-1 pl-5">
          {(['r1', 'r2', 'r3', 'r4', 'r5'] as const).map((k) => (
            <li key={k}>{t(`charter.${k}`)}</li>
          ))}
        </ul>
        <p className="text-muted">{t('charter.check')}</p>
      </TextSection>

      <TextSection title={t('notDone.title')}>
        <p>{t('notDone.text')}</p>
      </TextSection>
    </TextPage>
  );
}
