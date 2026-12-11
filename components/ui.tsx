import { CountUp } from "./CountUp";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getSdg, sdgIcon, USE_OFFICIAL_SDG_ICONS } from "@/content/sdgs";
import type { SdgNumber, Track } from "@/content/types";
import { TRACKS } from "@/lib/content";
import { t } from "@/content/site";

export function ArrowRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Section({ children, className = "", id, tone = "default", labelledBy }: { children: ReactNode; className?: string; id?: string; tone?: "default" | "sand" | "forest" | "white"; labelledBy?: string }) {
  const tones = { default: "", sand: "bg-sand-200/60", forest: "bg-forest-900 text-sand-100", white: "bg-sand-50" };
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-16 sm:py-24 ${tones[tone]} ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, lede, id, align = "left", invert = false, action }: { eyebrow?: string; title: ReactNode; lede?: ReactNode; id?: string; align?: "left" | "center"; invert?: boolean; action?: ReactNode }) {
  return (
    <div className={`reveal mb-10 flex flex-col gap-6 sm:mb-14 ${align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={align === "center" ? "max-w-3xl" : "max-w-3xl"}>
        {eyebrow && <p className={`eyebrow mb-3 ${invert ? "!text-terracotta-200" : ""}`}>{eyebrow}</p>}
        <h2 id={id} className={`text-3xl leading-tight sm:text-4xl lg:text-5xl ${invert ? "!text-sand-50" : ""}`}>{title}</h2>
        {lede && <p className={`mt-4 text-lg leading-relaxed ${invert ? "text-forest-200" : "text-muted"}`}>{lede}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, lede, children }: { eyebrow?: string; title: ReactNode; lede?: ReactNode; children?: ReactNode }) {
  return (
    <header className="border-b border-sand-300/70 bg-sand-50">
      <div className="container-x py-14 sm:py-20">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="max-w-4xl text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">{title}</h1>
        {lede && <p className="lede mt-6 max-w-3xl">{lede}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}

/** Square SDG icon: the official UN icon, or a numbered colour tile if USE_OFFICIAL_SDG_ICONS is false. */
export function SdgIcon({ n, size = 44, className = "", decorative = false }: { n: SdgNumber; size?: number; className?: string; decorative?: boolean }) {
  const s = getSdg(n);
  if (USE_OFFICIAL_SDG_ICONS) {
    return <Image src={sdgIcon(n)} alt={decorative ? "" : `SDG ${n}: ${s.name}`} width={size} height={size} className={`rounded-[3px] ${className}`} style={{ width: size, height: size }} />;
  }
  return (
    <span className={`grid place-items-center rounded-[3px] font-serif font-semibold ${className}`} style={{ width: size, height: size, backgroundColor: s.color, color: s.textOnColor, fontSize: size * 0.42 }} aria-hidden={decorative || undefined} role={decorative ? undefined : "img"} aria-label={decorative ? undefined : `SDG ${n}: ${s.name}`}>
      {n}
    </span>
  );
}

/** Responsive square tile for grids. Uses the official icon when enabled. */
export function SdgTile({ n, href }: { n: SdgNumber; href?: string; size?: "sm" | "md" | "lg"; showName?: boolean }) {
  const s = getSdg(n);
  const inner = USE_OFFICIAL_SDG_ICONS ? (
    <span className="relative block aspect-square overflow-hidden rounded-md">
      <Image src={sdgIcon(n)} alt={href ? "" : `SDG ${n}: ${s.name}`} fill sizes="(min-width: 768px) 12vw, 30vw" className="object-cover" />
    </span>
  ) : (
    <span className="flex aspect-square flex-col justify-between rounded-md p-3 text-xs font-semibold leading-tight" style={{ backgroundColor: s.color, color: s.textOnColor }}>
      <span className="font-serif text-3xl leading-none">{n}</span>
      <span className="text-balance">{s.name}</span>
    </span>
  );
  if (!href) return <span className="block" title={`SDG ${n}: ${s.name}`}>{inner}</span>;
  return (
    <Link href={href} className="block rounded-md transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg" aria-label={`SDG ${n}: ${s.name}`}>
      {inner}
    </Link>
  );
}

/** Small pill: coloured number + name. Used on cards and details. */
export function SdgTag({ n, compact = false }: { n: SdgNumber; compact?: boolean }) {
  const s = getSdg(n);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 py-0.5 pr-2.5 pl-0.5 text-xs font-medium text-charcoal ring-1 ring-sand-300" title={`SDG ${n}: ${s.name}`}>
      <span className="grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] font-bold" style={{ backgroundColor: s.color, color: s.textOnColor }} aria-hidden="true">
        {n}
      </span>
      <span className={compact ? "sr-only" : ""}>{compact ? `SDG ${n}: ${s.name}` : s.name}</span>
    </span>
  );
}

export function SdgTags({ list, compact = false }: { list: SdgNumber[]; compact?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Sustainable Development Goals">
      {list.map((n) => (
        <li key={n}>
          <SdgTag n={n} compact={compact} />
        </li>
      ))}
    </ul>
  );
}

const trackStyles: Record<Track, string> = {
  skills: "bg-forest-900 text-sand-50",
  "service-learning": "bg-terracotta-600 text-white",
  homestay: "bg-sand-300 text-forest-950",
};

export function TrackBadge({ track, className = "" }: { track: Track; className?: string }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${trackStyles[track]} ${className}`}>{TRACKS[track].short}</span>;
}

export function SampleBadge({ label = t("sampleBadge"), className = "" }: { label?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border border-dashed border-terracotta-600/60 bg-sand-50/95 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-terracotta-700 ${className}`}>
      <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true"><circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M6 3.5v3M6 8.3v.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      {label}
    </span>
  );
}

export function StatBlock({ value, label, note, invert = false }: { value: string; label: string; note?: string; invert?: boolean }) {
  return (
    <div className={`border-t-2 pt-4 ${invert ? "border-terracotta-200/60" : "border-terracotta-600"}`}>
      <p className={`font-serif text-4xl leading-none sm:text-5xl ${invert ? "text-sand-50" : "text-forest-900"}`}><CountUp value={value} /></p>
      <p className={`mt-2 text-sm font-medium ${invert ? "text-forest-100" : "text-charcoal"}`}>{label}</p>
      {note && <p className={`mt-1 text-xs ${invert ? "text-forest-200" : "text-muted"}`}>{note}</p>}
    </div>
  );
}

export function ProgressBar({ value, max = 100, label, detail, color = "var(--color-forest-700)" }: { value: number; max?: number; label: string; detail?: string; color?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
        <span className="font-medium">{label}</span>
        <span className="shrink-0 tabular-nums text-muted">{detail ?? `${pct}%`}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-sand-300/70" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {it.href ? <Link href={it.href} className="underline-offset-4 hover:text-forest-900 hover:underline">{it.label}</Link> : <span aria-current="page" className="text-charcoal">{it.label}</span>}
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Clearly marked slot for content that must not be faked (testimonials, logos, press). */
export function Placeholder({ title, children, className = "" }: { title: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[var(--radius-card)] border-2 border-dashed border-sand-400 bg-sand-50/60 p-6 text-center ${className}`}>
      <p className="font-serif text-lg text-forest-900">{title}</p>
      {children && <div className="mt-2 text-sm text-muted">{children}</div>}
    </div>
  );
}

export function Check({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.12" />
      <path d="m6 10.5 2.5 2.5L14 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Cross({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.12" />
      <path d="m7 7 6 6m0-6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CheckList({ items, variant = "check" }: { items: string[]; variant?: "check" | "cross" }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          {variant === "check" ? <Check className="mt-0.5 h-5 w-5 shrink-0 text-forest-700" /> : <Cross className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-600" />}
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-sand-300 border-y border-sand-300">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-serif text-lg text-forest-900 [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full ring-1 ring-forest-900/20 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
