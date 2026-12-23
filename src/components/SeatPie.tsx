/**
 * A seat share drawn as a pie (lot 4, F2): the party's seats in its line
 * colour (lot 5; accent when no line applies), the rest of the assembly in the rule colour, starting at twelve
 * o'clock and running clockwise. A short tick under the disc marks half the
 * seats, so a majority reads at a glance whatever the fill behind it.
 *
 * Decorative only: every pie is printed next to its figures ("152 sièges sur
 * 630 (24,1 %)"), so it is hidden from screen readers. No shadow, no
 * gradient (lot 3 charter); colours follow the light and dark tokens.
 */
export default function SeatPie({ seats, total, size = 44, fill = 'fill-accent' }: { seats: number; total: number; size?: number; fill?: string }) {
  const share = total > 0 ? Math.min(1, Math.max(0, seats / total)) : 0;
  const angle = share * 2 * Math.PI;
  const x = Math.sin(angle).toFixed(4);
  const y = (-Math.cos(angle)).toFixed(4);
  const largeArc = share > 0.5 ? 1 : 0;

  return (
    <svg viewBox="-1.1 -1.1 2.2 2.45" width={size} height={size * (2.45 / 2.2)} aria-hidden="true" focusable="false" className="shrink-0">
      <circle r="1" className="fill-line" />
      {share >= 1 ? (
        <circle r="1" className={fill} />
      ) : share > 0 ? (
        <path d={`M0 0 L0 -1 A1 1 0 ${largeArc} 1 ${x} ${y} Z`} className={fill} />
      ) : null}
      <circle r="1" fill="none" className="stroke-ink" strokeWidth="0.035" />
      <line x1="0" y1="1" x2="0" y2="1.3" className="stroke-ink" strokeWidth="0.06" />
    </svg>
  );
}
