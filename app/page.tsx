import Link from "next/link";
import { Artwork } from "@/components/Artwork";
import { AseanMap } from "@/components/AseanMap";
import { ProgrammeCard } from "@/components/cards";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ArrowRight, Check, Placeholder, SampleBadge, Section, SectionHeading, SdgTile, StatBlock } from "@/components/ui";
import { site } from "@/content/site";
import { activeSdgs, communities, formatNumber, formatSgd, impact, programmes, TRACKS } from "@/lib/content";
import type { Track } from "@/content/types";

const steps = [
  { n: "01", title: "The community defines the need", body: "Village committees, cooperatives and local leaders choose the priorities and approve every plan. We start by listening." },
  { n: "02", title: "Professionals plan and design", body: "Skills Expeditions bring engineers, accountants, marketers and other professionals to co-design solutions with local staff." },
  { n: "03", title: "Students build and maintain", body: "Service-Learning Journeys bring school and university groups back each season to build, maintain and learn." },
  { n: "04", title: "Homestays share the income", body: "Every visitor stays with a host family, so households earn from every trip, before, during and after each project." },
];

const ethics = [
  "Projects are chosen and led by the community",
  "Local staff and leaders on every trip",
  "No orphanage visits, ever",
  "No unsupervised contact with children",
  "Consent before any photo of community members",
  "Transparent fees, with the split published",
];

const featuredSlugs = ["riau-mangrove-weekend", "laos-gravity-water-engineering", "mekong-flood-safe-house-build"];

export default function Home() {
  const featured = featuredSlugs.map((s) => programmes.find((p) => p.slug === s)!);
  const trackImages: Record<Track, { key: string; alt: string }> = {
    skills: { key: "solar", alt: "Illustration of solar panels under a warm sun" },
    "service-learning": { key: "mangroves", alt: "Illustration of mangrove trees growing in shallow water" },
    homestay: { key: "stiltHouse", alt: "Illustration of a raised wooden house among rice fields" },
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <div className="container-x grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <p className="eyebrow mb-5">Community-led volunteer travel · Southeast Asia</p>
            <h1 id="hero-title" className="text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl">
              Your skills.
              <br />
              <em className="font-normal text-terracotta-600">Their plan.</em>
              <br />
              Lasting change.
            </h1>
            <p className="lede mt-7 max-w-xl">
              We build multi-year partnerships with communities across ASEAN. They decide what&apos;s needed; professionals, students and homestay guests come back year after year to help deliver it.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/programmes" className="btn-primary">Find a programme <ArrowRight /></Link>
              <Link href="/schools" className="btn-ghost">For schools</Link>
            </div>
          </div>
          <div className="relative">
            <Artwork image={{ key: "hero", alt: "Illustration of layered green hills under a pale sun" }} priority className="aspect-[4/5] rounded-[1.5rem] sm:aspect-[5/4] lg:aspect-[4/5]" sizes="(min-width: 1024px) 45vw, 100vw" />
            <div className="absolute -bottom-5 left-4 right-4 rounded-xl bg-sand-50/95 p-4 shadow-xl ring-1 ring-sand-300 backdrop-blur sm:left-auto sm:right-6 sm:w-72">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Expertise · Hands · Income</p>
              <p className="mt-1 font-serif text-lg leading-snug text-forest-900">Coming back year after year, so communities grow more self-sufficient.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <Section tone="white" labelledBy="how-title">
        <SectionHeading id="how-title" eyebrow="How it works" title="One community. One plan. Three kinds of visitor." lede="Each partnership runs for several years. Every visit builds on the one before." />
        <ol className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-sand-300 ring-1 ring-sand-300 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n} className="reveal relative bg-sand-50 p-7" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="font-serif text-5xl text-terracotta-500/80">{s.n}</span>
              <h3 className="mt-6 text-xl leading-snug">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Tracks */}
      <Section labelledBy="tracks-title">
        <SectionHeading id="tracks-title" eyebrow="Ways to take part" title="Choose your track" />
        <div className="grid gap-6 md:grid-cols-3">
          {(Object.keys(TRACKS) as Track[]).map((k, i) => {
            const tr = TRACKS[k];
            return (
              <article key={k} className="card reveal group relative overflow-hidden" style={{ transitionDelay: `${i * 80}ms` }}>
                <Artwork image={trackImages[k]} className="aspect-[3/2]" />
                <div className="p-6 sm:p-7">
                  <p className="eyebrow">{tr.audience}</p>
                  <h3 className="mt-2 text-2xl">
                    <Link href={k === "homestay" ? "/homestays" : tr.href} className="after:absolute after:inset-0">{tr.label}</Link>
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{tr.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 group-hover:text-terracotta-700">Learn more <ArrowRight /></span>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* SDG strip */}
      <Section tone="white" labelledBy="sdg-title">
        <SectionHeading
          id="sdg-title"
          eyebrow="Sustainable Development Goals"
          title="The goals our communities are working toward"
          lede="Select a goal to see programmes that address it."
          action={<Link href="/sdgs" className="btn-ghost">Explore all 17 goals</Link>}
        />
        <ul className="reveal grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
          {activeSdgs().map((n) => (
            <li key={n}>
              <SdgTile n={n} href={`/programmes?sdg=${n}`} />
            </li>
          ))}
        </ul>
      </Section>

      {/* Map */}
      <Section labelledBy="map-title-h">
        <SectionHeading id="map-title-h" eyebrow="Where we work" title="Six sample communities across ASEAN" lede="Select a marker to preview a community. All locations are shown by region only." />
        <div className="reveal grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <AseanMap />
          <ul className="grid content-start gap-3">
            {communities.map((c) => (
              <li key={c.slug}>
                <Link href={`/communities/${c.slug}`} className="group flex items-center justify-between gap-4 rounded-xl bg-sand-50 px-5 py-4 ring-1 ring-sand-300 transition hover:ring-forest-700">
                  <span>
                    <span className="block text-sm font-semibold text-forest-900">{c.region}</span>
                    <span className="block text-sm text-muted">{c.focus}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted group-hover:text-terracotta-700" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Featured */}
      <Section tone="sand" labelledBy="featured-title">
        <SectionHeading id="featured-title" eyebrow="Sample itineraries" title="Featured programmes" action={<Link href="/programmes" className="btn-primary">See all programmes <ArrowRight /></Link>} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <div key={p.slug} className="reveal"><ProgrammeCard p={p} /></div>
          ))}
        </div>
      </Section>

      {/* Impact preview */}
      <Section tone="forest" labelledBy="impact-title">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <SectionHeading id="impact-title" invert eyebrow="Impact tracker" title="What we will measure, and how we will report it" lede="The figures below are illustrative. They show how the tracker will look, not real results." />
          <SampleBadge label="Illustrative figures" className="self-start" />
        </div>
        <div className="reveal grid grid-cols-2 gap-8 lg:grid-cols-4">
          <StatBlock invert value={formatNumber(impact.totals.projectsCompleted)} label="Projects completed" note="Sample data" />
          <StatBlock invert value={formatNumber(impact.totals.peopleReached)} label="People reached" note="Sample data" />
          <StatBlock invert value={formatSgd(impact.totals.homestayIncomeSgd)} label="Paid to host families" note="Sample data" />
          <StatBlock invert value={formatNumber(impact.totals.volunteerHours)} label="Volunteer hours" note="Sample data" />
        </div>
        <Link href="/impact" className="btn-light mt-12">Open the impact dashboard <ArrowRight /></Link>
      </Section>

      {/* Ethics */}
      <Section tone="white" labelledBy="ethics-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <p className="eyebrow mb-3">Our promise</p>
            <h2 id="ethics-title" className="text-3xl leading-tight sm:text-4xl lg:text-5xl">Ethics you can check</h2>
            <p className="lede mt-5">Volunteer travel can do harm. Our principles are written down, published and apply to every trip, every visitor and every member of our team.</p>
            <Link href="/approach" className="btn-ghost mt-8">Read our approach and safeguarding policy</Link>
          </div>
          <ul className="reveal grid gap-4 sm:grid-cols-2">
            {ethics.map((e) => (
              <li key={e} className="flex gap-3 rounded-xl bg-sand-100 p-5 ring-1 ring-sand-300">
                <Check className="h-6 w-6 shrink-0 text-forest-700" />
                <span className="font-medium leading-snug">{e}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Stories placeholder */}
      <Section labelledBy="stories-title">
        <SectionHeading id="stories-title" eyebrow="Voices" title="Stories from the field" lede="We will only publish real stories, shared with consent." />
        <div className="grid gap-6 md:grid-cols-3">
          <Placeholder title="Participant story coming soon">Reserved for a real participant&apos;s account, shared with their consent.</Placeholder>
          <Placeholder title="Community voice coming soon">Reserved for a story told by a partner community, in their own words.</Placeholder>
          <Placeholder title="Teacher reflection coming soon">Reserved for a real educator&apos;s reflection after a journey.</Placeholder>
        </div>
      </Section>

      {/* Final CTA + Newsletter */}
      <section className="pb-20" aria-labelledby="cta-title">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-[1.5rem] bg-terracotta-600 text-white lg:grid-cols-[1.2fr_1fr]">
            <div className="p-8 sm:p-12 lg:p-16">
              <h2 id="cta-title" className="text-3xl leading-tight !text-white sm:text-4xl lg:text-5xl">Not sure where to start?</h2>
              <p className="mt-4 max-w-lg text-lg text-terracotta-100">Answer five quick questions and we&apos;ll suggest programmes that match your skills, time and causes you care about.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/plan-a-trip" className="btn-light">Take the trip planner <ArrowRight /></Link>
                <Link href="/contact" className="btn rounded-full text-white ring-1 ring-white/50 hover:bg-white/10">Talk to us</Link>
              </div>
            </div>
            <div className="bg-terracotta-700 p-8 sm:p-12 lg:p-16">
              <h3 className="text-2xl !text-white">Field notes, every two months</h3>
              <p className="mt-2 text-sm text-terracotta-100">New programmes, community updates and what we&apos;re learning. No spam.</p>
              <div className="mt-6"><NewsletterForm /></div>
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-muted">{site.sampleNotice}</p>
        </div>
      </section>
    </>
  );
}
