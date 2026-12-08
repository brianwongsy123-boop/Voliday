import type { ReactNode } from "react";

export interface TimelineItem {
  marker: ReactNode;
  title: string;
  meta?: ReactNode;
  body?: ReactNode;
  status?: "done" | "in-progress" | "planned";
}

const statusLabel = { done: "Completed", "in-progress": "In progress", planned: "Planned" };
const dot = {
  done: "bg-forest-700 text-sand-50 ring-forest-700",
  "in-progress": "bg-terracotta-600 text-white ring-terracotta-600",
  planned: "bg-sand-50 text-forest-900 ring-sand-400",
};

/** Vertical timeline used for itineraries (day-by-day) and community roadmaps. */
export function Timeline({ items, label }: { items: TimelineItem[]; label: string }) {
  return (
    <ol className="relative" aria-label={label}>
      {items.map((it, i) => {
        const st = it.status ?? "done";
        return (
          <li key={i} className="relative grid grid-cols-[3rem_1fr] gap-4 pb-10 last:pb-0 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
            {i < items.length - 1 && <span className="absolute top-12 bottom-0 left-6 w-px bg-sand-400 sm:left-7" aria-hidden="true" />}
            <span className={`relative z-10 grid h-12 w-12 place-items-center rounded-full font-serif text-sm font-semibold ring-2 sm:h-14 sm:w-14 ${it.status ? dot[st] : "bg-forest-900 text-sand-50 ring-forest-900"}`}>
              {it.marker}
            </span>
            <div className="pt-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-xl leading-snug">{it.title}</h3>
                {it.status && (
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${st === "done" ? "bg-forest-100 text-forest-900" : st === "in-progress" ? "bg-terracotta-100 text-terracotta-700" : "bg-sand-200 text-muted"}`}>
                    {statusLabel[st]}
                  </span>
                )}
              </div>
              {it.meta && <div className="mt-1 text-sm text-muted">{it.meta}</div>}
              {it.body && <div className="mt-3 leading-relaxed text-charcoal/90">{it.body}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
