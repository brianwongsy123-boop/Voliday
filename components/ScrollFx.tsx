"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const clamp = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/**
 * Scroll-linked effects. Sets a --p custom property (0 to 1) on every [data-scroll] element; CSS does the rest.
 *   data-scroll          progress while the element passes through the viewport
 *   data-scroll="exit"   0 at the top of the page, 1 once the element has scrolled out of view (heroes)
 *   data-scroll="sticky" progress through a tall track whose child is position: sticky
 * Adds .fx to <html> when active. Does nothing for people who prefer reduced motion.
 */
export function ScrollFx() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) { root.classList.remove("fx"); return; }
    root.classList.add("fx");
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll]"));
    if (!els.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const values = els.map((el) => {
        const r = el.getBoundingClientRect();
        const mode = el.dataset.scroll;
        if (mode === "exit") return clamp(-r.top / Math.max(1, r.height));
        if (mode === "sticky") return clamp(-r.top / Math.max(1, r.height - vh));
        return clamp((vh - r.top) / (vh + r.height));
      });
      els.forEach((el, i) => el.style.setProperty("--p", values[i].toFixed(4)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);
  return null;
}
