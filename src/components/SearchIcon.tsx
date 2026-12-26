export default function SearchIcon({ className = 'h-[1.1em] w-[1.1em]' }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={`shrink-0 ${className}`}>
      <circle cx="8.5" cy="8.5" r="5.5" />
      <line x1="12.7" y1="12.7" x2="17.5" y2="17.5" />
    </svg>
  );
}
