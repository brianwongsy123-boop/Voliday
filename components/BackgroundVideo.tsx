"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Decorative, muted, looping background video.
 * - Loads only after the page has finished loading, so it never delays the first paint.
 * - Skipped entirely for people who prefer reduced motion or have Data Saver on; the poster image shows instead.
 * - Pauses when off screen, and has a visible pause button (WCAG 2.2.2).
 * `src` is the path without extension: a .webm (smaller) and an .mp4 (Safari fallback) must both exist.
 * Render the poster image as a sibling underneath this component.
 */
export function BackgroundVideo({ src, className = "", buttonClassName = "absolute bottom-4 left-4" }: { src: string; className?: string; buttonClassName?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    const start = () => window.setTimeout(() => setEnabled(true), 200);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!enabled || !v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [enabled]);

  if (!enabled) return null;

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { userPaused.current = false; v.play().catch(() => {}); setPaused(false); }
    else { userPaused.current = true; v.pause(); setPaused(true); }
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setVisible(true)}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${visible ? "opacity-100" : "opacity-0"} ${className}`}
      >
        <source src={`${src}.webm`} type="video/webm" />
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={paused}
        className={`z-10 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white ring-1 ring-white/30 backdrop-blur-sm transition hover:bg-black/75 ${buttonClassName}`}
      >
        {paused ? (
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" /></svg>
        )}
        {paused ? "Play video" : "Pause video"}
      </button>
    </>
  );
}
