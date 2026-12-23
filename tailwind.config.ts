import type { Config } from 'tailwindcss';

// Colours are CSS variables (globals.css), so the dark theme switches them
// all at once; the RGB-channel form keeps Tailwind's opacity modifiers.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: token('ink'),
        paper: token('paper'),
        line: token('line'),
        accent: token('accent'),
        muted: token('muted'),
        ochre: token('ochre'),
        remigration: token('remigration'),
        reduction: token('reduction'),
      },
      fontFamily: {
        // Headings: Bodoni Moda. Body: Source Serif 4. Figures: IBM Plex Sans
        // Condensed. Dates and identifiers: IBM Plex Mono.
        serif: ['var(--font-display)', 'Didot', '"Bodoni 72"', 'serif'],
        text: ['var(--font-text)', 'Georgia', 'serif'],
        sans: ['var(--font-data)', 'Arial Narrow', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        measure: '68ch',
      },
    },
  },
  plugins: [],
};

export default config;
