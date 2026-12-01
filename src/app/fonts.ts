import { Bodoni_Moda, IBM_Plex_Mono, IBM_Plex_Sans_Condensed, Source_Serif_4 } from 'next/font/google';

/**
 * Typefaces of the lot 3 graphic charter. next/font downloads them at build
 * time and serves them from the site itself: no request to Google from the
 * reader's browser (J3), and fallback metrics are adjusted so the swap does
 * not shift the layout. Latin and Latin Extended cover the party names
 * (Országgyűlés, Șoșoacă, Krišjānis); Greek and Japanese names use the
 * system fallback.
 */
export const display = Bodoni_Moda({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  variable: '--font-display',
  display: 'swap',
});

export const text = Source_Serif_4({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  variable: '--font-text',
  display: 'swap',
});

export const data = IBM_Plex_Sans_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-data',
  display: 'swap',
});

export const mono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const fontVariables = [display.variable, text.variable, data.variable, mono.variable].join(' ');
