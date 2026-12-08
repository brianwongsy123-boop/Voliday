"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { SdgNumber } from "@/content/types";
import { SdgTags, ArrowRight } from "./ui";

export type MarkerData = { slug: string; name: string; country: string; region: string; focus: string; sdgs: SdgNumber[]; programmes: number; x: number; y: number };

export function MapMarkers({ markers }: { markers: MarkerData[] }) {
  const [active, setActive] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const current = markers.find((m) => m.slug === active);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest("[data-map-marker]") && !cardRef.current?.contains(t)) setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, [active]);

  return (
    <>
      <ul className="absolute inset-0" aria-label="Communities on the map">
        {markers.map((m) => (
          <li key={m.slug} className="absolute" style={{ left: `${m.x}%`, top: `${m.y}%` }}>
            <button
              type="button"
              data-map-marker
              onClick={() => setActive((a) => (a === m.slug ? null : m.slug))}
              aria-expanded={active === m.slug}
              aria-controls="map-preview"
              className="group relative -translate-x-1/2 -translate-y-1/2 p-2"
            >
              <span className="sr-only">{m.name}, {m.country}</span>
              <span className={`absolute inset-0 m-auto h-6 w-6 rounded-full bg-terracotta-500/30 motion-safe:animate-ping ${active === m.slug ? "" : "hidden group-hover:block"}`} aria-hidden="true" />
              <span className={`relative block h-5 w-5 rounded-full border-[3px] border-sand-50 shadow-md transition-transform group-hover:scale-125 ${active === m.slug ? "scale-125 bg-terracotta-600" : "bg-forest-900"}`} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      {current && (
        <div
          ref={cardRef}
          id="map-preview"
          role="dialog"
          aria-label={`${current.name} preview`}
          className="absolute right-3 bottom-8 left-3 z-10 rounded-xl bg-sand-50 p-5 shadow-xl ring-1 ring-sand-300 motion-safe:animate-fade-up sm:right-auto sm:left-4 sm:w-80"
          style={{ top: "auto" }}
        >
          <button type="button" onClick={() => setActive(null)} className="absolute top-2 right-2 grid h-9 w-9 place-items-center rounded-full hover:bg-sand-200" aria-label="Close preview">
            <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
          <p className="eyebrow">{current.country} · Sample</p>
          <p className="mt-1 pr-8 font-serif text-lg leading-snug text-forest-900">{current.name}</p>
          <p className="mt-1 text-sm text-muted">{current.focus}</p>
          <div className="mt-3"><SdgTags list={current.sdgs} compact /></div>
          <Link href={`/communities/${current.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-700 underline-offset-4 hover:underline">
            View community and {current.programmes} programme{current.programmes === 1 ? "" : "s"} <ArrowRight />
          </Link>
        </div>
      )}
    </>
  );
}
