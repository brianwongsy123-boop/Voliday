/** Voliday wordmark: a simple serif wordmark with a returning-arc mark ("we come back"). */
export function Logo({ className = "", invert = false }: { className?: string; invert?: boolean }) {
  const ink = invert ? "#f6f1e7" : "#1f3b2d";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill={ink} />
        <path d="M8.5 18.5c1.6 4 5.6 5.8 9.4 4.6 3.4-1 5.5-4.4 5-7.9" fill="none" stroke="#c0613f" strokeWidth="2.4" strokeLinecap="round" />
        <path d="m21 13.6 2.4 1.6 1.5-2.5" fill="none" stroke="#c0613f" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 9.5 16 18l6-8.5" fill="none" stroke={invert ? "#1f3b2d" : "#f6f1e7"} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-serif text-2xl font-semibold tracking-tight" style={{ color: ink }}>
        Voliday
      </span>
    </span>
  );
}
