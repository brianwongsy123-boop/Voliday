import type { CostSplit } from "@/content/types";
import { formatSgd } from "@/lib/content";

export const COST_LABELS: Record<keyof CostSplit, { label: string; color: string; description: string }> = {
  communityProject: { label: "Community project", color: "#1f3b2d", description: "Materials, tools and the community's project fund" },
  hostFamilies: { label: "Host families", color: "#a3472a", description: "Paid directly to host households for rooms and meals" },
  localStaff: { label: "Local staff", color: "#7f9a77", description: "Coordinators, interpreters, builders and technicians" },
  operations: { label: "Operations", color: "#c8b797", description: "Insurance, safety, transport, admin and preparation" },
};

/** Donut chart + table showing where the fee goes. Table is the accessible source of truth. */
export function CostBreakdown({ split, priceMid }: { split: CostSplit; priceMid: number }) {
  const entries = (Object.keys(COST_LABELS) as (keyof CostSplit)[]).map((k) => ({ key: k, pct: split[k], ...COST_LABELS[k] }));
  const R = 70;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <figure className="grid items-center gap-8 sm:grid-cols-[220px_1fr]">
      <svg viewBox="0 0 200 200" className="mx-auto w-48 sm:w-full" aria-hidden="true">
        <g transform="rotate(-90 100 100)">
          {entries.map((e) => {
            const len = (e.pct / 100) * C;
            const el = <circle key={e.key} cx="100" cy="100" r={R} fill="none" stroke={e.color} strokeWidth="30" strokeDasharray={`${len - 2} ${C - len + 2}`} strokeDashoffset={-offset} />;
            offset += len;
            return el;
          })}
        </g>
        <text x="100" y="96" textAnchor="middle" className="fill-forest-900 font-serif" fontSize="26">{split.communityProject + split.hostFamilies}%</text>
        <text x="100" y="116" textAnchor="middle" className="fill-muted" fontSize="10">stays in the</text>
        <text x="100" y="129" textAnchor="middle" className="fill-muted" fontSize="10">community</text>
      </svg>
      <div>
        <table className="w-full text-sm">
          <caption className="sr-only">How the programme fee is split</caption>
          <thead>
            <tr className="border-b border-sand-300 text-left text-muted">
              <th scope="col" className="py-2 font-medium">Where it goes</th>
              <th scope="col" className="py-2 text-right font-medium">Share</th>
              <th scope="col" className="py-2 text-right font-medium">Of ~{formatSgd(priceMid)}</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.key} className="border-b border-sand-300/70 align-top">
                <th scope="row" className="py-3 pr-3 text-left font-normal">
                  <span className="flex items-start gap-2.5">
                    <span className="mt-1 h-3 w-3 shrink-0 rounded-sm" style={{ backgroundColor: e.color }} aria-hidden="true" />
                    <span>
                      <span className="block font-medium">{e.label}</span>
                      <span className="block text-xs text-muted">{e.description}</span>
                    </span>
                  </span>
                </th>
                <td className="py-3 text-right tabular-nums font-medium">{e.pct}%</td>
                <td className="py-3 text-right tabular-nums text-muted">{formatSgd(Math.round((priceMid * e.pct) / 100 / 5) * 5)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <figcaption className="mt-3 text-xs text-muted">Illustrative split based on the middle of the indicative price range. Final figures are confirmed in your written quote.</figcaption>
      </div>
    </figure>
  );
}

/** Simple horizontal bar chart with an accessible list structure. */
export function BarChart({ data, label, format = (n: number) => n.toLocaleString("en-SG") }: { data: { label: string; value: number; color?: string }[]; label: string; format?: (n: number) => string }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <figure>
      <figcaption className="sr-only">{label}</figcaption>
      <ul className="space-y-3">
        {data.map((d) => (
          <li key={d.label} className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[minmax(0,13rem)_1fr_auto]">
            <span className="truncate" title={d.label}>{d.label}</span>
            <span className="h-3 overflow-hidden rounded-full bg-sand-300/60" aria-hidden="true">
              <span className="block h-full rounded-full" style={{ width: `${(d.value / max) * 100}%`, backgroundColor: d.color ?? "var(--color-forest-700)" }} />
            </span>
            <span className="tabular-nums font-medium">{format(d.value)}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
