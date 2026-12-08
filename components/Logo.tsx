/**
 * Voliday logo: two interlocking rings (green and terracotta) with a lowercase serif wordmark.
 * `invert` is for dark backgrounds: the green ring and wordmark turn cream.
 */
export const LOGO_GREEN = "#2b4c3b";
export const LOGO_CLAY = "#b76747";
export const LOGO_CREAM = "#f3ede2";

export function LogoMark({ className = "h-8 w-auto", invert = false }: { className?: string; invert?: boolean }) {
  const left = invert ? LOGO_CREAM : LOGO_GREEN;
  // Each logo instance needs its own clip id when several appear on one page.
  const clip = invert ? "voliday-ring-clip-inv" : "voliday-ring-clip";
  return (
    <svg viewBox="0 0 100 60" className={className} aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <rect x="40" y="38" width="18" height="22" />
        </clipPath>
      </defs>
      <circle cx="36" cy="30" r="22" fill="none" stroke={left} strokeWidth="9" />
      <circle cx="64" cy="30" r="22" fill="none" stroke={LOGO_CLAY} strokeWidth="9" />
      {/* Redraw the green ring where it crosses in front, so the rings interlock. */}
      <circle cx="36" cy="30" r="22" fill="none" stroke={left} strokeWidth="9" clipPath={`url(#${clip})`} />
    </svg>
  );
}

export function Logo({ className = "", invert = false }: { className?: string; invert?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark invert={invert} className="h-8 w-auto" />
      <span className="font-serif text-2xl font-semibold leading-none tracking-tight" style={{ color: invert ? LOGO_CREAM : LOGO_GREEN }}>
        voliday
      </span>
    </span>
  );
}
