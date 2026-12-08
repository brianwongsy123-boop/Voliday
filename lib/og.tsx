import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card design. */
export function ogImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f6f1e7", padding: 72, fontFamily: "serif", position: "relative" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <path d="M790 630 C830 500 950 410 1070 428 S1170 410 1200 415 V630Z" fill="#7f9a77" />
          <path d="M700 630 C760 565 890 520 1040 540 S1160 525 1200 528 V630Z" fill="#2a4a39" />
          <circle cx="1040" cy="170" r="70" fill="#f1cdb8" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34, color: "#2b4c3b", fontWeight: 700 }}>
          <svg width="80" height="48" viewBox="0 0 100 60">
            <defs><clipPath id="c"><rect x="40" y="38" width="18" height="22" /></clipPath></defs>
            <circle cx="36" cy="30" r="22" fill="none" stroke="#2b4c3b" strokeWidth="9" />
            <circle cx="64" cy="30" r="22" fill="none" stroke="#b76747" strokeWidth="9" />
            <circle cx="36" cy="30" r="22" fill="none" stroke="#2b4c3b" strokeWidth="9" clipPath="url(#c)" />
          </svg>
          voliday
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#a3472a", fontFamily: "sans-serif", fontWeight: 700 }}>{eyebrow}</div>
          <div style={{ fontSize: 64, lineHeight: 1.05, color: "#1f3b2d", marginTop: 18 }}>{title}</div>
          {subtitle && <div style={{ fontSize: 28, color: "#555b55", marginTop: 20, maxWidth: 620, fontFamily: "sans-serif" }}>{subtitle}</div>}
        </div>
      </div>
    ),
    ogSize,
  );
}
