import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card design. */
export function ogImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f6f1e7", padding: 72, fontFamily: "serif", position: "relative" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <path d="M600 430 C760 360 900 380 1020 410 S1150 380 1200 390 V630 H600Z" fill="#7f9a77" />
          <path d="M520 520 C700 470 860 500 1000 520 S1150 500 1200 505 V630 H520Z" fill="#2a4a39" />
          <circle cx="1040" cy="170" r="70" fill="#f1cdb8" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34, color: "#1f3b2d", fontWeight: 700 }}>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: "#1f3b2d", display: "flex" }} />
          Voliday
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
          <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#a3472a", fontFamily: "sans-serif", fontWeight: 700 }}>{eyebrow}</div>
          <div style={{ fontSize: 68, lineHeight: 1.05, color: "#1f3b2d", marginTop: 18 }}>{title}</div>
          {subtitle && <div style={{ fontSize: 28, color: "#555b55", marginTop: 20, fontFamily: "sans-serif" }}>{subtitle}</div>}
        </div>
      </div>
    ),
    ogSize,
  );
}
