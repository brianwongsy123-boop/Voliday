"use client";

import { useEffect, useRef } from "react";

/**
 * Counts a figure up from zero the first time it scrolls into view.
 * Renders the final value on the server, so it is correct without JavaScript, for reduced motion and for screen readers.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!el || !m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: leave it be
    const target = parseFloat(m[2].replace(/,/g, ""));
    const decimals = (m[2].split(".")[1] ?? "").length;
    const fmt = (n: number) => m[1] + n.toLocaleString("en-SG", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + m[3];
    el.textContent = fmt(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1600);
        el.textContent = k < 1 ? fmt(target * (1 - Math.pow(1 - k, 3))) : value;
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = value; };
  }, [value]);
  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">{value}</span>
      <span className="sr-only">{value}</span>
    </>
  );
}
