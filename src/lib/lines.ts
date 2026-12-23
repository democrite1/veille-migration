import type { Classification } from '@/data/types';

/**
 * The two lines of the method's first axis (lot 5): every profile is either
 * "remigration" or "reduction", as its intention badge says. Colours are marks
 * only and always sit next to a text label (see the tokens in globals.css).
 */
export type Line = 'remigration' | 'reduction';

export const lineOf = (intention: Pick<Classification, 'tag'>): Line => (intention.tag === 'remigration' ? 'remigration' : 'reduction');

/** Literal class names, so Tailwind keeps them. */
export const LINE_BG = { remigration: 'bg-remigration', reduction: 'bg-reduction' } as const;
export const LINE_BORDER = { remigration: 'border-l-remigration', reduction: 'border-l-reduction' } as const;
export const LINE_FILL = { remigration: 'fill-remigration', reduction: 'fill-reduction' } as const;
