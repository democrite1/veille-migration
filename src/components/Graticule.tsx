/**
 * Meridians and parallels of an orthographic globe, drawn in thin lines: the
 * watermark of the masthead. Decorative, hidden from assistive technology.
 */
export default function Graticule({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="-200 -200 400 400" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="0.8">
        <circle cx="0" cy="0" r="180" />
        <ellipse cx="0" cy="0" rx="155" ry="180" />
        <ellipse cx="0" cy="0" rx="112" ry="180" />
        <ellipse cx="0" cy="0" rx="58" ry="180" />
        <line x1="0" y1="-180" x2="0" y2="180" />
        <line x1="-180" y1="0" x2="180" y2="0" />
        <path d="M -176 -40 Q 0 -20 176 -40" />
        <path d="M -176 40 Q 0 60 176 40" />
        <path d="M -156 -90 Q 0 -70 156 -90" />
        <path d="M -156 90 Q 0 110 156 90" />
        <path d="M -90 -156 Q 0 -146 90 -156" />
        <path d="M -90 156 Q 0 166 90 156" />
      </g>
    </svg>
  );
}
