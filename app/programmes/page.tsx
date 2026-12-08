import type { Metadata } from "next";
import { Suspense } from "react";
import { ProgrammeCard } from "@/components/cards";
import { ProgrammeFinder, type FilterDef, type FinderItem } from "@/components/ProgrammeFinder";
import { PageHeader } from "@/components/ui";
import { activeSdgs, allSkills, communities, COUNTRIES, DIFFICULTY, DURATION_BUCKETS, getCommunity, GROUP_TYPES, MONTHS, programmes, TRACKS } from "@/lib/content";
import { getSdg } from "@/content/sdgs";
import type { CountryCode, Difficulty, GroupType, Month, Track } from "@/content/types";

export const metadata: Metadata = {
  title: "Find a programme",
  description: "Filter sample Skills Expeditions, Service-Learning Journeys and Community Homestays across Southeast Asia by country, SDG, duration, month and group type.",
  alternates: { canonical: "/programmes" },
};

export default function ProgrammesPage() {
  const items: FinderItem[] = programmes.map((p) => ({
    slug: p.slug,
    country: getCommunity(p.communitySlug)!.country,
    sdgs: p.sdgs,
    track: p.track,
    durationDays: p.durationDays,
    months: p.months,
    groupTypes: p.groupTypes,
    difficulty: p.difficulty,
    skills: p.skills,
  }));
  const cards = Object.fromEntries(programmes.map((p) => [p.slug, <ProgrammeCard key={p.slug} p={p} headingLevel="h2" />]));
  const countries = Array.from(new Set(communities.map((c) => c.country))) as CountryCode[];

  const filters: FilterDef[] = [
    { key: "country", label: "Country", options: countries.map((c) => ({ value: c, label: COUNTRIES[c] })) },
    { key: "sdg", label: "SDG", options: activeSdgs().map((n) => ({ value: String(n), label: `${n} · ${getSdg(n).name}` })) },
    { key: "track", label: "Track", options: (Object.keys(TRACKS) as Track[]).map((t) => ({ value: t, label: TRACKS[t].short })) },
    { key: "duration", label: "Duration", options: DURATION_BUCKETS.map((d) => ({ value: d.id, label: d.label })) },
    { key: "month", label: "Month", options: (Object.keys(MONTHS).map(Number) as Month[]).map((m) => ({ value: String(m), label: MONTHS[m] })) },
    { key: "group", label: "Group type", options: (Object.keys(GROUP_TYPES) as GroupType[]).map((g) => ({ value: g, label: GROUP_TYPES[g] })) },
    { key: "difficulty", label: "Difficulty", options: (Object.keys(DIFFICULTY) as Difficulty[]).map((d) => ({ value: d, label: DIFFICULTY[d] })) },
    { key: "skill", label: "Skill or profession", options: allSkills().map((s) => ({ value: s, label: s })) },
  ];

  return (
    <>
      <PageHeader eyebrow="Programmes" title="Find a programme" lede="Every programme is part of a community's long-term plan. Filter by where, when, who's going and the goals you care about. All programmes shown are samples." />
      <div className="container-x py-12 sm:py-16">
        <Suspense
          fallback={
            <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 lg:ml-[19.5rem]">
              {programmes.map((p) => <li key={p.slug}>{cards[p.slug]}</li>)}
            </ul>
          }
        >
          <ProgrammeFinder items={items} cards={cards} filters={filters} />
        </Suspense>
      </div>
    </>
  );
}
