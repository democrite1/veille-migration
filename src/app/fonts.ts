import { Bodoni_Moda, IBM_Plex_Mono, IBM_Plex_Sans_Condensed, Source_Serif_4 } from 'next/font/google';

/**
 * Typefaces of the lot 3 graphic charter. next/font downloads them at build
 * time and serves them from the site itself: no request to Google from the
 * reader's browser (J3). They use font-display: optional, so a font that
 * arrives late is never swapped in under the reader: no layout shift (CLS 0),
 * at the cost of the fallback on a very slow first visit. Latin and Latin
 * Extended cover the party names (Országgyűlés, Șoșoacă, Krišjānis); Greek
 * and Japanese names use the system fallback.
 *
 * Only the two faces that carry the page are preloaded: headings (Bodoni
 * Moda) and upright body text (Source Serif 4). Italic, figures and dates are
 * fetched when a page first uses them (lot 9). Preloading all sixteen files
 * (about 650 KB) held the page heading back for some 5 seconds on a slow
 * mobile connection.
 */
export const display = Bodoni_Moda({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  variable: '--font-display',
  display: 'optional',
});

export const text = Source_Serif_4({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  style: ['normal'],
  variable: '--font-text',
  display: 'optional',
});

// A separate call so the upright face can be preloaded without the italic.
// Both declare the family "Source Serif 4", so italic text finds this face
// with no extra CSS; its variable is listed below so its @font-face is emitted.
export const textItalic = Source_Serif_4({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  style: ['italic'],
  variable: '--font-text-italic',
  display: 'optional',
  preload: false,
});

export const data = IBM_Plex_Sans_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-data',
  display: 'optional',
  preload: false,
});

export const mono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'optional',
  preload: false,
});

export const fontVariables = [display.variable, text.variable, textItalic.variable, data.variable, mono.variable].join(' ');
