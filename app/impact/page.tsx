import type { Metadata } from "next";
import Link from "next/link";
import { BarChart } from "@/components/charts";
import { PageHeader, ProgressBar, SampleBadge, Section, SectionHeading, StatBlock } from "@/components/ui";
import { getSdg } from "@/content/sdgs";
import { formatNumber, formatSgd, getCommunity, impact, COUNTRIES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Impact tracker",
  description: "How Voliday will measure and report impact: projects completed, people reached, homestay income and volunteer hours, by community and SDG. Illustrative sample data.",
  alternates: { canonical: "/impact" },
};

export default function ImpactPage() {
  const t = impact.totals;
  return (
    <>
      <PageHeader eyebrow="Impact" title="An impact tracker built for honesty" lede="This dashboard shows how we'll report progress for every community. All figures below are illustrative sample data, not real results.">
        <SampleBadge label="Illustrative figures: not real results" className="!text-xs" />
      </PageHeader>

      <Section labelledBy="totals-h">
        <h2 id="totals-h" className="sr-only">Totals across all communities</h2>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          <StatBlock value={formatNumber(t.projectsCompleted)} label="Projects completed" note="Sample data" />
          <StatBlock value={formatNumber(t.peopleReached)} label="People reached" note="Residents in households directly served (sample)" />
          <StatBlock value={formatSgd(t.homestayIncomeSgd)} label="Homestay income earned" note="Paid to host households (sample)" />
          <StatBlock value={formatNumber(t.volunteerHours)} label="Volunteer hours" note="On-site project hours (sample)" />
        </div>
      </Section>

      <Section tone="white" labelledBy="bycomm-h">
        <SectionHeading id="bycomm-h" eyebrow="By community" title="Progress toward each community's goals" lede="Goals are set by each community. Bars show progress against their targets." />
        <div className="grid gap-6 md:grid-cols-2">
          {impact.byCommunity.map((ci) => {
            const c = getCommunity(ci.communitySlug)!;
            return (
              <article key={ci.communitySlug} className="reveal rounded-[var(--radius-card)] bg-sand-100 p-6 ring-1 ring-sand-300 sm:p-7">
                <p className="eyebrow">{COUNTRIES[c.country]}</p>
                <h3 className="mt-1 text-xl"><Link href={`/communities/${c.slug}`} className="hover:underline">{c.region}</Link></h3>
                <dl className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                  {[
                    ["Projects", formatNumber(ci.projectsCompleted)],
                    ["People", formatNumber(ci.peopleReached)],
                    ["Host income", formatSgd(ci.homestayIncomeSgd)],
                    ["Hours", formatNumber(ci.volunteerHours)],
                  ].map(([k, v]) => (
                    <div key={k}><dt className="text-muted">{k}</dt><dd className="font-serif text-xl text-forest-900">{v}</dd></div>
                  ))}
                </dl>
                <div className="mt-6 space-y-4">
                  {ci.goals.map((g) => <ProgressBar key={g.label} label={g.label} value={g.current} max={g.target} detail={`${formatNumber(g.current)} of ${formatNumber(g.target)} ${g.unit}`} />)}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section labelledBy="charts-h">
        <SectionHeading id="charts-h" eyebrow="Breakdowns" title="By community and by goal" />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <h3 className="mb-6 text-xl">Homestay income by community (S$)</h3>
            <BarChart label="Homestay income by community, sample data" format={formatSgd} data={impact.byCommunity.map((c) => ({ label: getCommunity(c.communitySlug)!.region, value: c.homestayIncomeSgd, color: "var(--color-terracotta-600)" }))} />
          </div>
          <div className="card p-6 sm:p-8">
            <h3 className="mb-6 text-xl">Volunteer hours by SDG</h3>
            <BarChart label="Volunteer hours by SDG, sample data" data={impact.bySdg.map((s) => ({ label: `${s.sdg} · ${getSdg(s.sdg).name}`, value: s.volunteerHours, color: getSdg(s.sdg).color }))} />
          </div>
        </div>
        <p className="mt-4 text-xs text-muted">Projects can contribute to more than one goal, so totals by SDG do not add up to overall totals.</p>
      </Section>

      <Section tone="forest" labelledBy="method-h">
        <SectionHeading id="method-h" invert eyebrow="Measurement" title="Our approach to measurement and honesty" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["Community-defined goals", "Each community decides what success looks like: households with water nearby, members with clear accounts, seedlings that survive."],
            ["Outputs ≠ outcomes", "We report what we did (outputs) separately from what changed (outcomes), and never present one as the other."],
            ["Money actually paid", "Homestay income is what host households actually received, not projections."],
            ["Show our working", "Each figure will link to how it was collected, by whom and when, including gaps and uncertainty."],
          ].map(([t, b]) => (
            <div key={t} className="border-t border-terracotta-200/50 pt-5">
              <h3 className="text-xl !text-sand-50">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-200">{b}</p>
            </div>
          ))}
        </div>
        <Link href="/journal/measuring-honestly" className="btn-light mt-12">Read: Measuring impact honestly</Link>
      </Section>
    </>
  );
}
