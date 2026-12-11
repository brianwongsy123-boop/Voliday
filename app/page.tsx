import Image from "next/image";
import Link from "next/link";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { Artwork } from "@/components/Artwork";
import { AseanMap } from "@/components/AseanMap";
import { ProgrammeCard } from "@/components/cards";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ArrowRight, Check, Placeholder, SampleBadge, SdgIcon, Section, SectionHeading, SdgTile, StatBlock } from "@/components/ui";
import { site } from "@/content/site";
import { images } from "@/content/images";
import { getSdg } from "@/content/sdgs";
import { headlineFacts, pressingGoals } from "@/content/sdgProgress";
import { activeSdgs, communities, formatNumber, formatSgd, impact, programmes, programmesForSdg, TRACKS } from "@/lib/content";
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
    skills: { key: "ledger", alt: "Colleagues taking notes around a wooden table" },
    "service-learning": { key: "lecture", alt: "Adults listening to a presentation in a seminar room" },
    homestay: { key: "stiltSea", alt: "Wooden longtail boats on a turquoise beach beneath limestone cliffs" },
  };

  return (
    <>
      {/* Hero */}
      <section data-scroll="exit" className="relative isolate overflow-hidden bg-forest-950" aria-labelledby="hero-title">
        <div className="hero-media absolute inset-0 -z-10">
          <Image src="/videos/hero-forest-poster.jpg" alt="" fill preload fetchPriority="high" sizes="100vw" quality={70} className="object-cover" />
          <BackgroundVideo src="/videos/hero-forest" buttonClassName="absolute bottom-5 left-4 sm:left-8" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/90 via-forest-950/60 to-forest-950/10" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-forest-950/70 to-transparent" aria-hidden="true" />
        <div className="hero-copy container-x flex min-h-[86vh] flex-col justify-center py-24 sm:min-h-[92vh]">
          <div className="max-w-2xl">
            <p className="rise mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta-200">Community-led volunteer travel · Southeast Asia</p>
            <h1 id="hero-title" className="text-[2.75rem] leading-[1.02] !text-white sm:text-6xl lg:text-7xl">
              <span className="rise block" style={{ animationDelay: "80ms" }}>Your skills.</span>
              <em className="rise block font-normal text-terracotta-200" style={{ animationDelay: "200ms" }}>Their plan.</em>
              <span className="rise block" style={{ animationDelay: "320ms" }}>Lasting change.</span>
            </h1>
            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl" style={{ animationDelay: "460ms" }}>
              We build multi-year partnerships with communities across ASEAN. They decide what&apos;s needed; professionals, students and homestay guests come back year after year to help deliver it.
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "580ms" }}>
              <Link href="/programmes" className="btn-light">Find a programme <ArrowRight /></Link>
              <Link href="/schools" className="btn rounded-full text-white ring-1 ring-white/60 hover:bg-white/10">For schools</Link>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 sm:flex" aria-hidden="true">
          Scroll
          <span className="block h-10 w-px overflow-hidden bg-white/20"><span className="scroll-cue block h-full w-full bg-white" /></span>
        </div>
        <p className="absolute right-4 bottom-3 text-[10px] text-white/60">Stock video · Mixkit</p>
      </section>

      {/* How it works */}
      <Section tone="white" labelledBy="how-title">
        <SectionHeading id="how-title" eyebrow="How it works" title="One community. One plan. Three kinds of visitor." lede="Each partnership runs for several years. Every visit builds on the one before." />
        <div data-scroll className="mb-6 h-1 overflow-hidden rounded-full bg-sand-200" aria-hidden="true">
          <div className="line-grow h-full origin-left rounded-full bg-terracotta-500" />
        </div>
        <ol className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-sand-300 ring-1 ring-sand-300 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n} className="reveal relative bg-sand-50 p-7" style={{ transitionDelay: `${i * 120}ms` }}>
              <span className="font-serif text-5xl text-terracotta-500/80">{s.n}</span>
              <h3 className="mt-6 text-xl leading-snug">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* People */}
      <section className="py-16 sm:py-20" aria-labelledby="people-title">
        <div className="container-x">
          <div className="mb-10 grid gap-6 lg:grid-cols-2 lg:items-end">
            <div className="reveal reveal-left">
              <p className="eyebrow mb-3">The people who make it work</p>
              <h2 id="people-title" className="text-3xl leading-tight sm:text-4xl lg:text-5xl">Professionals, students and local teams, side by side</h2>
            </div>
            <p className="lede reveal reveal-right">Engineers and designers plan with community committees. Student groups build alongside local builders. Local coordinators lead every trip, and host families welcome every visitor.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
            {[
              { key: "crafts", label: "Skills Expeditions", cls: "col-span-2 row-span-2 aspect-[4/3] lg:aspect-auto" },
              { key: "students", label: "Service-Learning Journeys", cls: "aspect-square" },
              { key: "solar", label: "Technical skills", cls: "aspect-square" },
              { key: "mangroves", label: "Restoration work", cls: "aspect-square" },
              { key: "homestayInterior", label: "Community Homestays", cls: "aspect-square" },
            ].map((t, i) => (
              <figure key={t.label} data-scroll className={`reveal reveal-zoom group relative overflow-hidden rounded-[var(--radius-card)] ${t.cls}`} style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="parallax absolute inset-0">
                  <Artwork image={{ key: t.key, alt: images[t.key]?.alt ?? "" }} className="!absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, 50vw" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10 text-sm font-semibold text-white">{t.label}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">Stock photos from Unsplash, shown for illustration. They are not Voliday participants or partner communities.</p>
        </div>
      </section>

      {/* Kinetic words */}
      <div data-scroll className="overflow-hidden border-y border-sand-300/70 py-8 sm:py-12" aria-hidden="true">
        <p className="kinetic-a whitespace-nowrap font-serif text-[15vw] leading-none text-forest-900 sm:text-[11vw]">Listen · Plan · Build · Return · Listen · Plan · Build</p>
        <p className="kinetic-b mt-2 whitespace-nowrap font-serif text-[15vw] leading-none italic text-transparent [-webkit-text-stroke:1.5px_var(--color-terracotta-500)] sm:text-[11vw]">Return · Listen · Plan · Build · Return · Listen · Plan</p>
      </div>

      {/* Expanding video band */}
      <section data-scroll="sticky" className="band-track relative bg-white" aria-labelledby="return-title">
        <div className="band-sticky overflow-hidden">
          <div className="band-window relative isolate h-full overflow-hidden bg-forest-950">
            <div className="band-media absolute inset-0 -z-10">
              <Image src="/videos/coast-poster.jpg" alt="" fill sizes="100vw" quality={65} className="object-cover" />
              <BackgroundVideo src="/videos/coast" buttonClassName="absolute bottom-5 left-4 sm:left-8" />
            </div>
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/85 via-forest-950/40 to-forest-950/20" aria-hidden="true" />
            <div className="band-copy container-x flex h-full min-h-[80vh] flex-col items-start justify-end pb-20 sm:pb-24 lg:justify-center lg:pb-0">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta-200">Why we come back</p>
              <h2 id="return-title" className="max-w-3xl text-4xl leading-[1.05] !text-white sm:text-6xl lg:text-7xl">We don&apos;t fly in once. We return, season after season.</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">Every partnership is planned over several years, so each group picks up where the last one left off, and host families earn from every visit.</p>
              <Link href="/approach" className="btn-light mt-8">How our partnerships work <ArrowRight /></Link>
            </div>
            <p className="absolute right-4 bottom-3 text-[10px] text-white/60">Stock video · Mixkit</p>
          </div>
        </div>
      </section>

      {/* Tracks */}
      <Section labelledBy="tracks-title">
        <SectionHeading id="tracks-title" eyebrow="Ways to take part" title="Choose your track" />
        <div className="grid gap-6 md:grid-cols-3">
          {(Object.keys(TRACKS) as Track[]).map((k, i) => {
            const tr = TRACKS[k];
            return (
              <article key={k} className="card reveal reveal-zoom group relative overflow-hidden" style={{ transitionDelay: `${i * 140}ms` }}>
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
        <ul className="reveal grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-13">
          {activeSdgs().map((n) => (
            <li key={n}>
              <SdgTile n={n} href={`/programmes?sdg=${n}`} />
            </li>
          ))}
        </ul>
      </Section>

      {/* Where help is needed most */}
      <Section tone="sand" labelledBy="pressing-title">
        <SectionHeading
          id="pressing-title"
          eyebrow="Where help is needed most"
          title="Asia-Pacific is off track. These goals are furthest behind."
          lede={<>According to the UN&apos;s latest regional data, only {headlineFacts[0].value} measurable targets are on track for 2030, and climate action is going backwards. We point our programmes at the goals that need it most.</>}
          action={<Link href="/sdg-progress" className="btn-primary">See the full progress data <ArrowRight /></Link>}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {pressingGoals.map((g, i) => {
            const count = programmesForSdg(g.sdg).length;
            return (
              <li key={g.sdg} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <Link href={`/sdg-progress#goal-${g.sdg}`} className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-sand-300 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]">
                  <SdgIcon n={g.sdg} size={72} decorative />
                  <p className="mt-4 font-serif text-lg leading-snug text-forest-900">{getSdg(g.sdg).name}</p>
                  <p className="mt-1 text-sm font-semibold text-terracotta-700">{g.escapStatus}</p>
                  <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-medium text-muted group-hover:text-terracotta-700">{count} programme{count === 1 ? "" : "s"} <ArrowRight /></span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-xs text-muted">Source: UN ESCAP, Asia and the Pacific SDG Progress Report 2025. Covers the whole Asia-Pacific region.</p>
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
          {featured.map((p, i) => (
            <div key={p.slug} className="reveal reveal-zoom" style={{ transitionDelay: `${i * 140}ms` }}><ProgrammeCard p={p} /></div>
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
          <div className="reveal reveal-left">
            <p className="eyebrow mb-3">Our promise</p>
            <h2 id="ethics-title" className="text-3xl leading-tight sm:text-4xl lg:text-5xl">Ethics you can check</h2>
            <p className="lede mt-5">Volunteer travel can do harm. Our principles are written down, published and apply to every trip, every visitor and every member of our team.</p>
            <Link href="/approach" className="btn-ghost mt-8">Read our approach and safeguarding policy</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {ethics.map((e, i) => (
              <li key={e} className="reveal reveal-right flex gap-3 rounded-xl bg-sand-100 p-5 ring-1 ring-sand-300" style={{ transitionDelay: `${i * 90}ms` }}>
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
