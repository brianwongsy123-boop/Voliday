import type { Metadata } from "next";
import { TripQuiz, type QuizProgramme } from "@/components/TripQuiz";
import { COUNTRIES, formatPriceRange, getCommunity, programmes, TRACKS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Trip planner",
  description: "Answer five quick questions and get matched to sample Voliday programmes that fit your group, skills, time and causes.",
  alternates: { canonical: "/plan-a-trip" },
};

export default function PlanPage() {
  const data: QuizProgramme[] = programmes.map((p) => {
    const c = getCommunity(p.communitySlug)!;
    return { slug: p.slug, title: p.title, track: p.track, trackLabel: TRACKS[p.track].label, region: c.region, country: COUNTRIES[c.country], durationLabel: p.durationLabel, durationDays: p.durationDays, price: formatPriceRange(p.priceSgd), sdgs: p.sdgs, groupTypes: p.groupTypes, skills: p.skills, months: p.months, status: p.status };
  });
  return (
    <div className="bg-sand-50">
      <div className="container-x grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-4">Trip planner</p>
          <h1 className="text-4xl leading-[1.08] sm:text-5xl">Find a programme in five questions</h1>
          <p className="lede mt-5">Tell us who&apos;s going, what you can bring and what you care about. We&apos;ll suggest the best matches from our sample programmes.</p>
          <p className="mt-6 text-sm text-muted">Your answers stay in your browser. Nothing is sent.</p>
        </div>
        <div className="rounded-[1.5rem] bg-sand-100 p-6 ring-1 ring-sand-300 sm:p-10">
          <TripQuiz programmes={data} />
        </div>
      </div>
    </div>
  );
}
