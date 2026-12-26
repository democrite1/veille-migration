'use client';

import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { prepare, search, type Hit, type Prepared, type SearchEntry, type SearchKind } from '@/lib/search';
import FlagIcon from './FlagIcon';
import SearchIcon from './SearchIcon';

const FIRST = 6;

function Result({ hit, locale }: { hit: Hit; locale: string }) {
  const { entry, excerpt } = hit;
  return (
    <li className="border-t border-line py-3 first:border-t-0">
      {/* A plain link: the browser then marks the entry it lands on (:target). */}
      <a href={`/${locale}${entry.href}`} className="h-item hover:text-accent">
        {entry.title}
      </a>
      <p className="text-sm text-muted">
        {entry.countries.map((c) => (
          <FlagIcon key={c} countryCode={c} className="mr-1.5 inline-block h-3.5 w-auto rounded-[1px] align-[-0.1em]" />
        ))}
        {[entry.place, entry.when, entry.note].filter(Boolean).join(' · ')}
      </p>
      {excerpt ? (
        <p className="mt-1 text-sm">
          {excerpt.map((p, i) => (p.found ? <mark key={i}>{p.text}</mark> : p.text))}
        </p>
      ) : null}
    </li>
  );
}

function Group({ kind, hits, locale }: { kind: SearchKind; hits: Hit[]; locale: string }) {
  const t = useTranslations('search');
  const [all, setAll] = useState(false);
  const shown = all ? hits : hits.slice(0, FIRST);
  return (
    <section aria-labelledby={`r-${kind}`} className="mt-8">
      <h2 id={`r-${kind}`} className="smallcaps border-b border-ink pb-1 font-text text-[1.05rem] text-muted">
        {t(`kind.${kind}`, { count: hits.length })}
      </h2>
      <ul className="m-0 list-none p-0">
        {shown.map((h) => (
          <Result key={h.entry.href} hit={h} locale={locale} />
        ))}
      </ul>
      {shown.length < hits.length ? (
        <button type="button" onClick={() => setAll(true)} className="link mt-1 text-sm">
          {t('more', { count: hits.length - shown.length })}
        </button>
      ) : null}
    </section>
  );
}

/**
 * The search field and its results. The index is loaded with the page; the
 * query is kept after the # of the address, which browsers never send to a
 * server, so that coming back from a result finds the search as it was.
 */
export default function SearchBox({ examples }: { examples: string[] }) {
  const t = useTranslations('search');
  const locale = useLocale();
  const field = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<Prepared[] | 'failed' | null>(null);
  const asked = useDeferredValue(query).trim();

  useEffect(() => {
    try {
      setQuery(decodeURIComponent(window.location.hash.slice(1)));
    } catch {
      // A hand-typed address that does not decode: start from an empty field.
    }
    // Not when coming back from a result: the reader is further down the list.
    if (!window.location.hash) field.current?.focus();
    const stop = new AbortController();
    fetch(`/${locale}/recherche/index.json`, { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((entries: SearchEntry[]) => setIndex(prepare(entries)))
      .catch(() => {
        if (!stop.signal.aborted) setIndex('failed');
      });
    return () => stop.abort();
  }, [locale]);

  useEffect(() => {
    if (index === null) return; // not before the address has been read
    const later = setTimeout(() => window.history.replaceState(null, '', asked ? `#${encodeURIComponent(asked)}` : window.location.pathname), 400);
    return () => clearTimeout(later);
  }, [asked, index]);

  const found = useMemo(() => (Array.isArray(index) ? search(index, asked) : null), [index, asked]);
  const total = found?.reduce((n, g) => n + g.hits.length, 0) ?? 0;

  return (
    <div className="mx-auto max-w-measure pt-8">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          field.current?.blur(); // closes the keyboard of a phone over the results
        }}
      >
        <label htmlFor="q" className="mb-2 block">
          {t('label')}
        </label>
        <span className="flex items-center gap-3 border border-muted/60 px-4 focus-within:border-accent focus-within:outline focus-within:outline-2 focus-within:outline-accent">
          <SearchIcon className="h-5 w-5 text-muted" />
          <input
            ref={field}
            id="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            className="min-h-[3rem] w-full min-w-0 bg-transparent font-sans text-lg text-ink outline-none"
          />
        </span>
      </form>

      <p role="status" className="mt-3 text-sm text-muted">
        {!asked
          ? null
          : index === 'failed'
            ? t('failed')
            : index === null
              ? t('loading')
              : t('count', { count: total, query: asked })}
      </p>

      {!asked ? (
        <p className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted">{t('examples')}</span>
          {examples.map((x) => (
            <button key={x} type="button" className="chip" onClick={() => setQuery(x)}>
              {x}
            </button>
          ))}
        </p>
      ) : null}

      {asked && (index === 'failed' || (found && !total)) ? (
        <p className="mt-2 text-sm">
          <Link href="/partis" className="link">
            {t('browse')}
          </Link>
        </p>
      ) : null}

      {found?.map((g) => <Group key={`${g.kind} ${asked}`} kind={g.kind} hits={g.hits} locale={locale} />)}
    </div>
  );
}
