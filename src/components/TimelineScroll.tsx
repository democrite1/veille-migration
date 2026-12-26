'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * The frame of a timeline. On a narrow screen the figure is wider than the
 * page and scrolls sideways: it used to open on its oldest end, months or
 * years away from what a reader looks for. It opens on `at`, the place of the
 * last update along the figure (0 to 1), set at `anchor` of the visible width
 * (lot 13, G36). Without JavaScript it opens on the left, as before.
 */
export default function TimelineScroll({ at, anchor, children }: { at: number; anchor: number; children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = frame.current;
    if (el) el.scrollLeft = at * el.scrollWidth - anchor * el.clientWidth;
  }, [at, anchor]);
  return (
    <div ref={frame} className="overflow-x-auto border-y border-line">
      {children}
    </div>
  );
}
