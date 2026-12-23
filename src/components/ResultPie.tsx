/**
 * An assembly as a pie (lot 5, G5): one slice per tracked party, in its line
 * colour (wine for remigration, ochre for reduction), the other seats in the
 * rule grey. Slices start at twelve o'clock and run clockwise, parted by a
 * thin gap in the paper colour; a tick under the disc marks half the seats.
 *
 * Decorative only: the legend beside it names every slice with its figures,
 * so the pie is hidden from screen readers and colour is never the only cue.
 */
export default function ResultPie({ slices, total, size = 72 }: { slices: { seats: number; fill: string }[]; total: number; size?: number }) {
  let start = 0;
  const paths = slices
    .filter((s) => s.seats > 0 && total > 0)
    .map((s, i) => {
      const from = start;
      const to = Math.min(1, start + s.seats / total);
      start = to;
      if (to - from >= 0.9999) return <circle key={i} r="1" className={s.fill} />;
      const point = (share: number) => `${Math.sin(share * 2 * Math.PI).toFixed(4)} ${(-Math.cos(share * 2 * Math.PI)).toFixed(4)}`;
      return (
        <path
          key={i}
          d={`M0 0 L${point(from)} A1 1 0 ${to - from > 0.5 ? 1 : 0} 1 ${point(to)} Z`}
          className={`${s.fill} stroke-paper`}
          strokeWidth="0.05"
          strokeLinejoin="round"
        />
      );
    });

  return (
    <svg viewBox="-1.1 -1.1 2.2 2.45" width={size} height={size * (2.45 / 2.2)} aria-hidden="true" focusable="false" className="shrink-0">
      <circle r="1" className="fill-line" />
      {paths}
      <circle r="1" fill="none" className="stroke-ink" strokeWidth="0.03" />
      <line x1="0" y1="1" x2="0" y2="1.3" className="stroke-ink" strokeWidth="0.05" />
    </svg>
  );
}
