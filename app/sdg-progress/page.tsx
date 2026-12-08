import type { Metadata } from "next";
import Link from "next/link";
import { ProgrammeCard } from "@/components/cards";
import { SdgProgressChart } from "@/components/SdgProgressChart";
import { ArrowRight, PageHeader, SdgIcon, Section, SectionHeading } from "@/components/ui";
import { getSdg } from "@/content/sdgs";
import { headlineFacts, pressingGoals, progressSource } from "@/content/sdgProgress";
import { programmesForSdg } from "@/lib/content";

export const metadata: Metadata = {
  title: "Where SDG progress is falling behind in Asia-Pacific",
  description: "The latest UN ESCAP data on Sustainable Development Goal progress in Asia and the Pacific, the most off-track goals, and the programmes that respond to them.",
  alternates: { canonical: "/sdg-progress" },
};

export default function SdgProgressPage() {
  return (
    <>
      <PageHeader
        eyebrow="SDG progress · Asia and the Pacific"
        title="Where the region is furthest behind, and where we focus"
        lede="With little more than three years left until 2030, none of the goals the UN can measure is on pace in Asia and the Pacific. We use the UN's own progress data to decide where our programmes can help most."
      >
        <p className="text-sm text-muted">
          Source: <a href={progressSource.url} className="font-medium text-terracotta-700 underline underline-offset-4">{progressSource.publisher}, {progressSource.title} ({progressSource.year})</a>
        </p>
      </PageHeader>

      <Section labelledBy="facts-h">
        <h2 id="facts-h" className="sr-only">Key findings</h2>
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {headlineFacts.map((f) => (
            <div key={f.value} className="border-t-2 border-terracotta-600 pt-4">
              <dt className="font-serif text-4xl text-forest-900 sm:text-5xl">{f.value}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{f.label}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="sand" id="pressing" labelledBy="pressing-h">
        <SectionHeading id="pressing-h" eyebrow="Most pressing" title="Five goals that need urgent action" lede="These are the goals ESCAP identifies as going backwards or moving far too slowly, matched to the programmes that respond to them." />
        <ol className="space-y-8">
          {pressingGoals.map((g, i) => {
            const s = getSdg(g.sdg);
            const progs = programmesForSdg(g.sdg);
            return (
              <li key={g.sdg} id={`goal-${g.sdg}`} className="reveal overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-sand-300">
                <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
                  <div className="flex gap-5">
                    <SdgIcon n={g.sdg} size={96} className="shrink-0" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-700">Priority {i + 1}</p>
                      <h3 className="mt-1 text-2xl">{s.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-terracotta-700">ESCAP: {g.escapStatus}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{g.finding}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">How our programmes respond</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{g.howWeRespond}</p>
                    {progs.length > 0 && (
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {progs.slice(0, 4).map((p) => (
                          <li key={p.slug}>
                            <Link href={`/programmes/${p.slug}`} className="flex items-center justify-between gap-3 rounded-lg bg-sand-200/70 px-4 py-3 text-sm font-medium hover:bg-sand-300/70">
                              <span>{p.title}</span>
                              <ArrowRight className="h-4 w-4 shrink-0 text-terracotta-700" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link href={`/programmes?sdg=${g.sdg}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-700 hover:underline">
                      All programmes for Goal {g.sdg} <ArrowRight />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section labelledBy="chart-h">
        <SectionHeading id="chart-h" eyebrow="All 17 goals" title="Progress since 2015, at a glance" lede="Each bar shows roughly how far the region has moved from its 2015 starting point towards the 2030 target. The dark line marks where a goal would be by 2024 if it were on pace." />
        <SdgProgressChart />
        <div className="mt-8 rounded-[var(--radius-card)] bg-sand-200/70 p-6 text-sm leading-relaxed text-muted">
          <p className="font-semibold text-charcoal">About this data</p>
          <p className="mt-2">
            Findings are from UN ESCAP&apos;s{" "}
            <a href={progressSource.highlightsUrl} className="font-medium text-terracotta-700 underline underline-offset-4">Asia and the Pacific SDG Progress Report 2025 highlights</a>. Percentages are approximate readings of the report&apos;s &ldquo;snapshot of progress&rdquo; chart and cover the whole Asia-Pacific region, not only ASEAN. ESCAP found too few indicators to assess Goals 5 and 16. See the full report for methodology and country-level detail.
          </p>
        </div>
      </Section>

      <section className="pb-20" aria-labelledby="act-h">
        <div className="container-x">
          <div className="flex flex-col items-start gap-6 rounded-[1.5rem] bg-forest-900 p-8 text-sand-100 sm:p-12 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="act-h" className="text-3xl !text-white">Put your skills where they&apos;re needed most</h2>
              <p className="mt-2 text-forest-200">Start with climate action, our first priority.</p>
            </div>
            <Link href="/programmes?sdg=13" className="btn-light shrink-0">Climate action programmes <ArrowRight /></Link>
          </div>
          <div className="mt-10">
            <h2 className="mb-6 text-2xl">Climate action programmes</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{programmesForSdg(13).map((p) => <ProgrammeCard key={p.slug} p={p} />)}</div>
          </div>
        </div>
      </section>
    </>
  );
}
