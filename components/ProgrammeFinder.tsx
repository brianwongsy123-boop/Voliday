"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, type ReactNode } from "react";

export type FinderItem = {
  slug: string;
  country: string;
  sdgs: number[];
  track: string;
  durationDays: number;
  months: number[];
  groupTypes: string[];
  difficulty: string;
  skills: string[];
};

export type FilterDef = { key: string; label: string; options: { value: string; label: string }[] };

const durationTest: Record<string, (d: number) => boolean> = {
  weekend: (d) => d <= 3,
  short: (d) => d >= 4 && d <= 6,
  long: (d) => d >= 7,
};

function matches(item: FinderItem, key: string, value: string) {
  switch (key) {
    case "country": return item.country === value;
    case "sdg": return item.sdgs.includes(Number(value));
    case "track": return item.track === value;
    case "duration": return durationTest[value]?.(item.durationDays) ?? true;
    case "month": return item.months.includes(Number(value));
    case "group": return item.groupTypes.includes(value);
    case "difficulty": return item.difficulty === value;
    case "skill": return item.skills.includes(value);
    default: return true;
  }
}

/**
 * Client-side programme filter. Filter state lives in the URL (?country=LA&sdg=6),
 * so any filtered view can be shared or bookmarked. Cards are rendered on the server
 * and passed in, so the client bundle carries only filter metadata.
 */
export function ProgrammeFinder({ items, cards, filters }: { items: FinderItem[]; cards: Record<string, ReactNode>; filters: FilterDef[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const active = useMemo(() => filters.map((f) => ({ ...f, value: params.get(f.key) ?? "" })).filter((f) => f.value), [params, filters]);
  const results = items.filter((it) => active.every((f) => matches(it, f.key, f.value)));

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value); else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[17rem_1fr]">
      <aside aria-labelledby="filters-title" className="lg:sticky lg:top-28 lg:self-start">
        <div className="flex items-center justify-between">
          <h2 id="filters-title" className="font-sans text-sm font-semibold uppercase tracking-[0.14em] !text-charcoal">Filter</h2>
          {active.length > 0 && (
            <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="text-sm font-medium text-terracotta-700 underline underline-offset-4">
              Clear all
            </button>
          )}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {filters.map((f) => (
            <div key={f.key}>
              <label htmlFor={`f-${f.key}`} className="field-label">{f.label}</label>
              <select id={`f-${f.key}`} className="field-input !py-2 text-sm" value={params.get(f.key) ?? ""} onChange={(e) => setParam(f.key, e.target.value)}>
                <option value="">Any</option>
                {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          ))}
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <p className="mr-2 font-medium" aria-live="polite" aria-atomic="true">
            {results.length} {results.length === 1 ? "programme" : "programmes"}
            {active.length > 0 && " match your filters"}
          </p>
          {active.map((f) => (
            <button key={f.key} type="button" onClick={() => setParam(f.key, "")} className="inline-flex items-center gap-1.5 rounded-full bg-forest-900 py-1.5 pr-2.5 pl-3.5 text-xs font-medium text-sand-50 hover:bg-forest-800">
              {f.label}: {f.options.find((o) => o.value === f.value)?.label ?? f.value}
              <span aria-hidden="true" className="text-base leading-none">×</span>
              <span className="sr-only">(remove filter)</span>
            </button>
          ))}
        </div>
        {results.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((r) => <li key={r.slug}>{cards[r.slug]}</li>)}
          </ul>
        ) : (
          <div className="rounded-[var(--radius-card)] border-2 border-dashed border-sand-400 p-10 text-center">
            <p className="font-serif text-2xl text-forest-900">No programmes match yet</p>
            <p className="mt-2 text-muted">Try removing a filter, or tell us what you&apos;re looking for and we&apos;ll let you know when something fits.</p>
            <div className="mt-6 flex justify-center gap-3">
              <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="btn-primary">Clear filters</button>
              <a href="/contact" className="btn-ghost">Contact us</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
