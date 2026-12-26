/**
 * Site search (lot 13, G39). It runs in the reader's browser on an index
 * prepared at build time (lib/searchIndex): results follow the typing, the
 * words typed are sent to no server, and the page stays static.
 */
export const SEARCH_KINDS = ['party', 'election', 'law', 'news'] as const;
export type SearchKind = (typeof SEARCH_KINDS)[number];

export interface SearchEntry {
  kind: SearchKind;
  /** Path on the site, without the locale prefix. */
  href: string;
  title: string;
  /** Country codes, for the flags, and their names in the language of the page. */
  countries: string[];
  place: string;
  /** ISO date, to sort by, and the same as shown. */
  date?: string;
  when?: string;
  /** Short line under the title: a party's positioning, the status of a law. */
  note?: string;
  /** Everything else that is searched, and quoted around the words found. */
  text: string;
  /** Searched but never shown: names in the other language, transliterations, classification. */
  alias: string;
}

const LETTERS: Record<string, string> = { ł: 'l', đ: 'd', ð: 'd', ø: 'o', æ: 'ae', œ: 'oe', ß: 'ss', þ: 'th', ı: 'i', ς: 'σ', '’': "'", '\u00A0': ' ' };
const WORD_CHAR = /[\p{L}\p{N}]/u;
/** Words too common to tell two entries apart. */
const COMMON = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'et', 'en', 'au', 'aux', 'un', 'une', 'the', 'of', 'and', 'in', 'to']);

/** Lower case, without accents. `at` gives, for each letter kept, its place in the text. */
export function fold(text: string): { folded: string; at: number[] } {
  let folded = '';
  const at: number[] = [];
  for (let i = 0; i < text.length; i++) {
    const c = text[i].toLowerCase();
    for (const x of LETTERS[c] ?? c.normalize('NFD').replace(/[\u0300-\u036f]/g, '')) {
      folded += x;
      at.push(i);
    }
  }
  return { folded, at };
}

/** The words of a query that count: folded, without articles unless there is nothing else. */
export function queryWords(query: string): string[] {
  const words = [...new Set(fold(query).folded.split(/[^\p{L}\p{N}]+/u).filter(Boolean))];
  const telling = words.filter((w) => w.length > 1 && !COMMON.has(w));
  return telling.length ? telling : words;
}

/** Places in `folded` where `word` begins a word. */
function starts(folded: string, word: string): number[] {
  const found: number[] = [];
  for (let i = folded.indexOf(word); i !== -1; i = folded.indexOf(word, i + 1)) if (i === 0 || !WORD_CHAR.test(folded[i - 1])) found.push(i);
  return found;
}

export interface Prepared {
  entry: SearchEntry;
  title: string;
  place: string;
  note: string;
  alias: string;
  text: string;
}
export const prepare = (entries: SearchEntry[]): Prepared[] =>
  entries.map((entry) => ({
    entry,
    title: fold(entry.title).folded,
    place: fold(entry.place).folded,
    note: fold(entry.note ?? '').folded,
    alias: fold(entry.alias).folded,
    text: fold(entry.text).folded,
  }));

/** 0 when the word is absent, more for a whole word than for the beginning of one. */
function weigh(folded: string, word: string, whole: number, partial: number): number {
  const at = starts(folded, word);
  if (!at.length) return 0;
  return at.some((i) => !WORD_CHAR.test(folded[i + word.length] ?? ' ')) ? whole : partial;
}

/** An excerpt, cut into pieces so that the words found can be marked. */
export type Piece = { text: string; found: boolean };
export interface Hit {
  entry: SearchEntry;
  score: number;
  excerpt?: Piece[];
}

/** Marks every word of the query in `text`. */
function mark(text: string, words: string[]): Piece[] {
  const { folded, at } = fold(text);
  const ranges = words
    .flatMap((w) => starts(folded, w).map((i) => [at[i], at[i + w.length - 1] + 1] as [number, number]))
    .sort((a, b) => a[0] - b[0]);
  const pieces: Piece[] = [];
  let done = 0;
  for (const [from, to] of ranges) {
    if (from < done) continue;
    if (from > done) pieces.push({ text: text.slice(done, from), found: false });
    pieces.push({ text: text.slice(from, to), found: true });
    done = to;
  }
  if (done < text.length) pieces.push({ text: text.slice(done), found: false });
  return pieces;
}

/** Some 160 characters of `text` around the first place where one of `words` stands. */
function excerptOf(text: string, words: string[]): Piece[] | undefined {
  const { folded, at } = fold(text);
  const first = Math.min(...words.flatMap((w) => starts(folded, w).slice(0, 1)));
  if (!Number.isFinite(first)) return undefined;
  const centre = at[first];
  // Each field sits on a line of its own: an excerpt never runs from one into the next.
  const lineStart = text.lastIndexOf('\n', centre) + 1;
  const next = text.indexOf('\n', centre);
  const lineEnd = next === -1 ? text.length : next;
  let from = Math.max(lineStart, centre - 60);
  let to = Math.min(lineEnd, centre + 110);
  if (from > lineStart) from = text.indexOf(' ', from) + 1;
  if (to < lineEnd) to = text.lastIndexOf(' ', to);
  return mark(`${from > lineStart ? '… ' : ''}${text.slice(from, to)}${to < lineEnd ? ' …' : ''}`, words);
}

/**
 * Entries holding every word of the query, by kind: the kind with the best
 * match first ("droit d'asile" opens on the laws, "Autriche" on the parties),
 * and the best match first within each.
 */
export function search(all: Prepared[], query: string): { kind: SearchKind; hits: Hit[] }[] {
  const result: Record<SearchKind, Hit[]> = { party: [], election: [], law: [], news: [] };
  const words = queryWords(query);
  if (!words.length) return [];
  for (const p of all) {
    let score = 0;
    const onlyInText: string[] = [];
    for (const w of words) {
      const named = Math.max(weigh(p.title, w, 20, 12), weigh(p.alias, w, 16, 8), weigh(p.place, w, 10, 6), weigh(p.note, w, 4, 2));
      const quoted = named ? 0 : weigh(p.text, w, 2, 1);
      if (!named && !quoted) {
        score = 0;
        break;
      }
      if (quoted) onlyInText.push(w);
      score += named + quoted;
    }
    if (score) result[p.entry.kind].push({ entry: p.entry, score, excerpt: onlyInText.length ? excerptOf(p.entry.text, onlyInText) : undefined });
  }
  return SEARCH_KINDS.map((kind) => ({
    kind,
    hits: result[kind].sort((a, b) => b.score - a.score || (b.entry.date ?? '').localeCompare(a.entry.date ?? '') || a.entry.title.localeCompare(b.entry.title)),
  }))
    .filter((g) => g.hits.length)
    .sort((a, b) => b.hits[0].score - a.hits[0].score);
}
