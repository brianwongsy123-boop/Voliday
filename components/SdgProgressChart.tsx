import Link from "next/link";
import { getSdg } from "@/content/sdgs";
import { EXPECTED_BY_2024, goalProgress, STATUS_LABEL, statusOf } from "@/content/sdgProgress";
import { SdgIcon } from "./ui";

const MIN = -30; // axis runs from -30% to 100%
const pos = (v: number) => ((v - MIN) / (100 - MIN)) * 100;

/** Horizontal progress chart for all 17 goals. Each row is also readable as text. */
export function SdgProgressChart() {
  return (
    <figure>
      <figcaption className="sr-only">Approximate progress of each SDG in Asia and the Pacific by 2024, as a share of the distance to the 2030 target. Source: UN ESCAP, 2025.</figcaption>
      <div className="mb-3 hidden grid-cols-[13rem_1fr_7.5rem] gap-4 text-xs font-medium text-muted sm:grid">
        <span>Goal</span>
        <span className="relative h-4">
          <span className="absolute -translate-x-1/2" style={{ left: `${pos(0)}%` }}>2015</span>
          <span className="absolute -translate-x-1/2 whitespace-nowrap font-semibold text-forest-900" style={{ left: `${pos(EXPECTED_BY_2024)}%` }}>On pace (2024)</span>
          <span className="absolute -translate-x-full" style={{ left: "100%" }}>2030 target</span>
        </span>
        <span className="text-right">Status</span>
      </div>
      <ul className="divide-y divide-sand-300 border-y border-sand-300">
        {goalProgress.map(({ sdg, progress }) => {
          const s = getSdg(sdg);
          const st = statusOf(progress);
          const zero = pos(0);
          return (
            <li key={sdg}>
              <Link href={`/sdgs/${sdg}`} className="grid grid-cols-[2.5rem_1fr] items-center gap-x-3 gap-y-2 py-3 hover:bg-sand-200/60 sm:grid-cols-[13rem_1fr_7.5rem] sm:gap-4">
                <span className="flex items-center gap-3 sm:col-span-1">
                  <SdgIcon n={sdg} size={40} decorative />
                  <span className="hidden text-sm font-medium leading-tight sm:block">{s.name}</span>
                </span>
                <span className="col-start-2 text-sm font-medium sm:hidden">{s.name}</span>
                <span className="relative col-span-2 h-5 rounded-full bg-sand-200 sm:col-span-1" aria-hidden="true">
                  <span className="absolute top-0 bottom-0 w-px bg-charcoal/30" style={{ left: `${zero}%` }} />
                  <span className="absolute -top-1 -bottom-1 w-0.5 bg-forest-900" style={{ left: `${pos(EXPECTED_BY_2024)}%` }} />
                  {progress === null ? (
                    <span className="absolute inset-y-0 flex items-center pl-2 text-[11px] text-muted" style={{ left: `${zero}%` }}>insufficient data</span>
                  ) : progress >= 0 ? (
                    <span className="absolute inset-y-0 rounded-r-full" style={{ left: `${zero}%`, width: `${pos(progress) - zero}%`, backgroundColor: s.color }} />
                  ) : (
                    <span className="absolute inset-y-0 rounded-l-full bg-terracotta-600" style={{ left: `${pos(progress)}%`, width: `${zero - pos(progress)}%` }} />
                  )}
                </span>
                <span className={`col-span-2 text-xs font-semibold sm:col-span-1 sm:text-right ${st === "regressing" ? "text-terracotta-700" : st === "far-too-slow" ? "text-terracotta-600" : "text-muted"}`}>
                  {STATUS_LABEL[st]}
                  {progress !== null && <span className="ml-1 font-normal text-muted">(~{progress}%)</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
