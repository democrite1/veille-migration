import { Bodoni_Moda, IBM_Plex_Mono, IBM_Plex_Sans_Condensed, Source_Serif_4 } from 'next/font/google';

/**
 * Typefaces of the lot 3 graphic charter. next/font downloads them at build
 * time and serves them from the site itself: no request to Google from the
 * reader's browser (J3). They are preloaded and use font-display: optional,
 * so a font that arrives late is never swapped in under the reader: no
 * layout shift (CLS 0), at the cost of the fallback on a very slow first
 * visit. Latin and Latin Extended cover the party names (Országgyűlés,
 * Șoșoacă, Krišjānis); Greek and Japanese names use the system fallback.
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
  style: ['normal', 'italic'],
  variable: '--font-text',
  display: 'optional',
});

export const data = IBM_Plex_Sans_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-data',
  display: 'optional',
});

export const mono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'optional',
});

export const fontVariables = [display.variable, text.variable, data.variable, mono.variable].join(' ');
