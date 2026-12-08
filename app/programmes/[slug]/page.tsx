import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Artwork } from "@/components/Artwork";
import { ProgrammeCard } from "@/components/cards";
import { CostBreakdown } from "@/components/charts";
import { Form, type FieldDef } from "@/components/Form";
import { JsonLd } from "@/components/JsonLd";
import { Timeline } from "@/components/Timeline";
import { ArrowRight, Breadcrumbs, CheckList, SampleBadge, SdgTag, TrackBadge } from "@/components/ui";
import { getSdg } from "@/content/sdgs";
import { site } from "@/content/site";
import { COUNTRIES, DIFFICULTY, formatPriceRange, getCommunity, getHomestay, GROUP_TYPES, MONTHS, programmes, programmesForCommunity, TRACKS } from "@/lib/content";
import { consentField, emailField, nameField, phoneField } from "@/lib/formFields";
import type { Programme } from "@/content/types";

export const dynamicParams = false;
export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = programmes.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} (sample programme)`,
    description: p.summary,
    alternates: { canonical: `/programmes/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, type: "article" },
  };
}

function enquiryFields(p: Programme): FieldDef[] {
  const base: FieldDef[] = [nameField, emailField, phoneField];
  if (p.status === "coming-soon") {
    return [nameField, emailField, { name: "groupType", label: "Who would be going?", type: "select", half: true, options: p.groupTypes.map((g) => ({ value: g, label: GROUP_TYPES[g] })) }, { name: "months", label: "Preferred months", type: "checkboxes", options: p.months.map((m) => ({ value: String(m), label: MONTHS[m] })) }, consentField];
  }
  const groupField: FieldDef = { name: "groupType", label: "Who's going?", type: "select", required: true, half: true, options: p.groupTypes.map((g) => ({ value: g, label: GROUP_TYPES[g] })) };
  const sizeField: FieldDef = { name: "groupSize", label: "Number of people", type: "number", required: true, half: true, min: 1, hint: `This programme suits ${p.groupSize.min}–${p.groupSize.max} people.` };
  const monthField: FieldDef = { name: "month", label: "Preferred month", type: "select", half: true, options: p.months.map((m) => ({ value: String(m), label: MONTHS[m] })) };
  const extra: FieldDef[] =
    p.track === "skills"
      ? [{ name: "profession", label: "Your profession", type: "text", required: true, half: true, autoComplete: "organization-title" }, { name: "experience", label: "Years of experience", type: "select", half: true, options: ["0–2", "3–5", "6–10", "10+"].map((v) => ({ value: v, label: v })) }]
      : p.track === "service-learning"
        ? [{ name: "institution", label: "School or university", type: "text", required: true, half: true, autoComplete: "organization" }, { name: "role", label: "Your role", type: "text", half: true, placeholder: "e.g. Head of Service Learning" }]
        : [];
  return [...base, groupField, sizeField, monthField, ...extra, { name: "message", label: "Anything we should know?", type: "textarea", placeholder: "Dates, questions, accessibility or dietary needs…" }, consentField];
}

function SectionBlock({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-sand-300 py-12 first:border-t-0 first:pt-0 sm:py-14">
      <h2 id={`${id}-h`} className="mb-6 text-2xl sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export default async function ProgrammePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = programmes.find((x) => x.slug === slug);
  if (!p) notFound();
  const c = getCommunity(p.communitySlug)!;
  const h = getHomestay(p.homestaySlug)!;
  const track = TRACKS[p.track];
  const related = programmesForCommunity(c.slug).filter((x) => x.slug !== p.slug).concat(programmes.filter((x) => x.track === p.track && x.communitySlug !== c.slug)).slice(0, 3);
  const priceMid = Math.round((p.priceSgd.min + p.priceSgd.max) / 2);
  const soon = p.status === "coming-soon";

  const toc = [
    ["overview", "Overview"],
    ["itinerary", "Itinerary"],
    ["who", "Who it's for"],
    ["stay", "Where you stay"],
    ["costs", "Costs"],
    ["safety", "Safety"],
    ["roadmap", "Long-term plan"],
    ["enquire", soon ? "Interest list" : "Enquire"],
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: p.title,
          description: p.summary,
          touristType: p.groupTypes.map((g) => GROUP_TYPES[g]),
          provider: { "@type": "Organization", name: site.name, url: site.url },
          itinerary: { "@type": "ItemList", itemListElement: p.itinerary.map((d) => ({ "@type": "ListItem", position: d.day, name: d.title, description: d.description })) },
          offers: { "@type": "AggregateOffer", priceCurrency: "SGD", lowPrice: p.priceSgd.min, highPrice: p.priceSgd.max, availability: soon ? "https://schema.org/PreOrder" : "https://schema.org/InStock" },
          url: `${site.url}/programmes/${p.slug}`,
        }}
      />
      <header className="border-b border-sand-300/70 bg-sand-50">
        <div className="container-x grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14">
          <div>
            <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/programmes", label: "Programmes" }, { label: p.title }]} />
            <div className="flex flex-wrap items-center gap-2">
              <TrackBadge track={p.track} />
              <SampleBadge />
              {soon && <span className="rounded-full bg-charcoal px-2.5 py-1 text-xs font-semibold text-white">Coming soon</span>}
            </div>
            <h1 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">{p.title}</h1>
            <p className="mt-3 text-lg text-muted">
              <Link href={`/communities/${c.slug}`} className="font-medium text-forest-900 underline decoration-sand-400 underline-offset-4 hover:decoration-forest-900">{c.region}</Link>, {COUNTRIES[c.country]}
            </p>
            <p className="lede mt-5">{p.summary}</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-sand-300 pt-6 sm:grid-cols-4">
              {[
                ["Duration", p.durationLabel],
                ["Group size", `${p.groupSize.min}–${p.groupSize.max} people`],
                ["Difficulty", DIFFICULTY[p.difficulty]],
                ["Indicative price", formatPriceRange(p.priceSgd)],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{k}</dt>
                  <dd className="mt-1 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#enquire" className="btn-accent">{soon ? "Join the interest list" : "Enquire about this programme"}</a>
              <a href="#itinerary" className="btn-ghost">See the itinerary</a>
            </div>
          </div>
          <Artwork image={p.image} priority className="aspect-[4/3] rounded-[1.5rem]" sizes="(min-width: 1024px) 45vw, 100vw" />
        </div>
      </header>

      <div className="container-x grid gap-12 py-12 lg:grid-cols-[13rem_1fr] lg:gap-16 lg:py-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-28 space-y-1 border-l border-sand-300 text-sm">
            {toc.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-muted hover:border-terracotta-600 hover:text-forest-900">{label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="max-w-3xl">
          <SectionBlock id="overview" title="Overview">
            <div className="prose-v text-lg">{p.overview.map((t) => <p key={t}>{t}</p>)}</div>
            <div className="mt-8 rounded-[var(--radius-card)] bg-sand-200/70 p-6 sm:p-7">
              <p className="eyebrow">The community&apos;s stated need</p>
              <p className="mt-2 font-serif text-xl text-forest-900">{c.name}</p>
              <ul className="mt-4 space-y-3">
                {c.needs.map((n) => (
                  <li key={n.title}>
                    <span className="font-semibold">{n.title}.</span> <span className="text-muted">{n.description}</span>
                  </li>
                ))}
              </ul>
              <Link href={`/communities/${c.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-700 hover:underline">Read the community&apos;s story <ArrowRight /></Link>
            </div>
            <h3 className="mt-10 mb-4 text-xl">SDGs addressed</h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {p.sdgs.map((n) => {
                const s = getSdg(n);
                return (
                  <li key={n} className="flex gap-3 rounded-xl bg-sand-50 p-4 ring-1 ring-sand-300">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md font-serif text-lg font-semibold" style={{ backgroundColor: s.color, color: s.textOnColor }} aria-hidden="true">{n}</span>
                    <span>
                      <Link href={`/sdgs/${n}`} className="font-semibold hover:underline">SDG {n}: {s.name}</Link>
                      <span className="mt-0.5 block text-sm text-muted">{s.plain}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </SectionBlock>

          <SectionBlock id="itinerary" title="Day by day">
            <Timeline label="Itinerary" items={p.itinerary.map((d) => ({ marker: <span><span className="sr-only">Day </span>{d.day}</span>, title: d.title, body: <><p>{d.description}</p>{d.activities && <ul className="mt-3 flex flex-wrap gap-2">{d.activities.map((a) => <li key={a} className="rounded-full bg-sand-200 px-3 py-1 text-xs font-medium">{a}</li>)}</ul>}</> }))} />
            <p className="mt-8 text-sm text-muted">Sample itinerary. Final plans depend on the community&apos;s calendar, the weather and the project&apos;s progress.</p>
          </SectionBlock>

          <SectionBlock id="who" title="Who it's for">
            <CheckList items={p.whoFor} />
            {p.skillsNeeded && (
              <>
                <h3 className="mt-10 mb-4 text-xl">Skills needed</h3>
                <ul className="flex flex-wrap gap-2">{p.skillsNeeded.map((s) => <li key={s} className="rounded-full bg-forest-100 px-3.5 py-1.5 text-sm font-medium text-forest-900">{s}</li>)}</ul>
                <p className="mt-4 text-sm text-muted">Not sure you&apos;re a fit? <Link href="/skills-expeditions#skills-match" className="font-medium text-terracotta-700 underline underline-offset-4">Try the skills match</Link>.</p>
              </>
            )}
            {p.learningOutcomes && (
              <>
                <h3 className="mt-10 mb-4 text-xl">Learning outcomes</h3>
                <ol className="space-y-3">
                  {p.learningOutcomes.map((o, i) => (
                    <li key={o.outcome} className="flex items-start gap-4 rounded-xl bg-sand-50 p-4 ring-1 ring-sand-300">
                      <span className="font-serif text-2xl leading-none text-terracotta-600">{i + 1}</span>
                      <span className="flex-1">{o.outcome}</span>
                      <SdgTag n={o.sdg} compact />
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-sm text-muted">Includes preparation modules, daily reflection and a project report template. <Link href="/schools" className="font-medium text-terracotta-700 underline underline-offset-4">See our service-learning framework</Link>.</p>
              </>
            )}
            {p.ageMin && <p className="mt-6 text-sm"><span className="font-semibold">Minimum age:</span> {p.ageMin}</p>}
          </SectionBlock>

          <SectionBlock id="stay" title="Where you stay">
            <div className="card grid overflow-hidden sm:grid-cols-[14rem_1fr]">
              <Artwork image={h.image} className="aspect-[4/3] sm:aspect-auto sm:h-full" sizes="(min-width: 640px) 14rem, 100vw" />
              <div className="p-6">
                <p className="font-serif text-xl text-forest-900">{h.name}</p>
                <p className="mt-2 text-muted">{h.summary}</p>
                <p className="mt-3 text-sm"><span className="font-semibold">{h.hostShare}%</span> of each night&apos;s homestay fee goes directly to the host household.</p>
                <Link href={`/homestays#${h.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-700 hover:underline">Meet the host families <ArrowRight /></Link>
              </div>
            </div>
          </SectionBlock>

          <SectionBlock id="costs" title="What's included, and where your fee goes">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="mb-4 text-lg">Included</h3>
                <CheckList items={p.included} />
              </div>
              <div>
                <h3 className="mb-4 text-lg">Not included</h3>
                <CheckList items={p.excluded} variant="cross" />
              </div>
            </div>
            <div className="mt-10 rounded-[var(--radius-card)] bg-sand-50 p-6 ring-1 ring-sand-300 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl">Transparent cost breakdown</h3>
                <SampleBadge label="Illustrative" />
              </div>
              <CostBreakdown split={p.costSplit} priceMid={priceMid} />
            </div>
          </SectionBlock>

          <SectionBlock id="safety" title="Safety and safeguarding">
            <CheckList items={p.safety} />
            <p className="mt-6 text-sm text-muted">Read our full <Link href="/approach#safeguarding" className="font-medium text-terracotta-700 underline underline-offset-4">safeguarding policy summary</Link>.</p>
          </SectionBlock>

          <SectionBlock id="roadmap" title="Part of a long-term plan">
            <ol className="grid gap-4 sm:grid-cols-3">
              {[
                ["Before", p.roadmapContribution.previous, "bg-forest-100"],
                ["This visit", p.roadmapContribution.thisVisit, "bg-terracotta-100"],
                ["Next", p.roadmapContribution.next, "bg-sand-200"],
              ].map(([k, v, bg]) => (
                <li key={k} className={`rounded-xl p-5 ${bg}`}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">{k}</p>
                  <p className="mt-2 leading-snug">{v}</p>
                </li>
              ))}
            </ol>
            <Link href={`/communities/${c.slug}#roadmap`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-700 hover:underline">See the full project roadmap <ArrowRight /></Link>
          </SectionBlock>

          <SectionBlock id="enquire" title={soon ? "Join the interest list" : "Enquire about this programme"}>
            <p className="mb-6 text-muted">
              {soon
                ? "Dates for this programme aren't open yet. Leave your details and we'll email you when they are."
                : `Tell us a little about ${p.track === "service-learning" ? "your group" : "yourself"} and we'll reply with dates, a detailed quote and next steps. ${track.audience}.`}
            </p>
            <div className="rounded-[var(--radius-card)] bg-sand-50 p-6 ring-1 ring-sand-300 sm:p-8">
              <Form
                formId={soon ? "interest-list" : "programme-enquiry"}
                fields={enquiryFields(p)}
                hidden={{ programme: p.slug }}
                submitLabel={soon ? "Join the interest list" : "Send enquiry"}
                successTitle={soon ? "You're on the interest list" : undefined}
                successBody={soon ? "We'll email you as soon as dates open for this programme." : undefined}
              />
            </div>
          </SectionBlock>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-sand-200/60 py-16" aria-labelledby="related-h">
          <div className="container-x">
            <h2 id="related-h" className="mb-8 text-3xl">You might also like</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ProgrammeCard key={r.slug} p={r} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
