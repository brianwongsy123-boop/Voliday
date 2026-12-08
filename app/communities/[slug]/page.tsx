import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Artwork } from "@/components/Artwork";
import { ProgrammeCard } from "@/components/cards";
import { Timeline } from "@/components/Timeline";
import { ArrowRight, Breadcrumbs, ProgressBar, SampleBadge, SdgTags, TrackBadge } from "@/components/ui";
import { communities, COUNTRIES, formatNumber, formatSgd, homestayForCommunity, impact, programmesForCommunity } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return communities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = communities.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: `${c.name} (sample community)`, description: c.summary, alternates: { canonical: `/communities/${c.slug}` } };
}

export default async function CommunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = communities.find((x) => x.slug === slug);
  if (!c) notFound();
  const progs = programmesForCommunity(c.slug);
  const home = homestayForCommunity(c.slug);
  const imp = impact.byCommunity.find((i) => i.communitySlug === c.slug);

  return (
    <>
      <header className="relative">
        <Artwork image={c.image} priority className="h-[42vh] min-h-72 sm:h-[52vh]" sizes="100vw" />
        <div className="container-x relative -mt-28 sm:-mt-36">
          <div className="rounded-[1.5rem] bg-sand-50 p-7 shadow-xl ring-1 ring-sand-300 sm:p-12 lg:w-3/4">
            <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/communities", label: "Communities" }, { label: c.region }]} />
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow">{COUNTRIES[c.country]} · {c.region}</p>
              <SampleBadge label="Sample community" />
            </div>
            <h1 className="mt-4 text-4xl leading-[1.08] sm:text-5xl">{c.name}</h1>
            <p className="lede mt-5">{c.summary}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <SdgTags list={c.sdgs} />
              <span className="text-muted">Partner since {c.partnerSince} (sample)</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container-x grid gap-14 py-16 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <div>
          <section aria-labelledby="story-h">
            <p className="eyebrow mb-3">In the community&apos;s words</p>
            <h2 id="story-h" className="text-3xl sm:text-4xl">Our story</h2>
            <div className="mt-6 space-y-5 border-l-2 border-terracotta-500 pl-6 font-serif text-xl leading-relaxed text-forest-950/90">
              {c.story.map((s) => <p key={s}>{s}</p>)}
            </div>
            <p className="mt-4 text-xs text-muted">Sample text written to illustrate how a community&apos;s own framing will be presented. Real stories will be written with, and approved by, each community.</p>
          </section>

          <section aria-labelledby="needs-h" className="mt-16">
            <h2 id="needs-h" className="text-3xl">Needs the community identified</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.needs.map((n, i) => (
                <li key={n.title} className="card p-6">
                  <span className="font-serif text-3xl text-terracotta-500">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-xl">{n.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{n.description}</p>
                  <div className="mt-4"><SdgTags list={n.sdgs} compact /></div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="projects-h" className="mt-16">
            <h2 id="projects-h" className="text-3xl">Current projects</h2>
            <ul className="mt-6 space-y-6">
              {c.currentProjects.map((p) => (
                <li key={p.title} className="rounded-xl bg-sand-50 p-6 ring-1 ring-sand-300">
                  <ProgressBar label={p.title} value={p.progress} detail={`${p.progress}% (sample)`} />
                  <p className="mt-3 text-sm text-muted">{p.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="roadmap" aria-labelledby="roadmap-h" className="mt-16">
            <h2 id="roadmap-h" className="text-3xl">Project roadmap</h2>
            <p className="mt-3 mb-8 text-muted">How successive visits build on each other, from listening to handover.</p>
            <Timeline
              label="Project roadmap"
              items={c.roadmap.map((r, i) => ({
                marker: i + 1,
                title: r.title,
                status: r.status,
                meta: <span className="flex flex-wrap items-center gap-2">{r.when}{r.track && <TrackBadge track={r.track} />}</span>,
                body: r.description,
              }))}
            />
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="card p-6">
            <h2 className="text-xl">At a glance</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-muted">Focus</dt><dd className="font-medium">{c.focus}</dd></div>
              <div><dt className="text-muted">Local team</dt><dd>{c.localTeam}</dd></div>
            </dl>
          </div>
          {imp && (
            <div className="card p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl">Progress</h2>
                <SampleBadge label="Illustrative" />
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div><dt className="text-muted">Volunteer hours</dt><dd className="font-serif text-2xl text-forest-900">{formatNumber(imp.volunteerHours)}</dd></div>
                <div><dt className="text-muted">Homestay income</dt><dd className="font-serif text-2xl text-forest-900">{formatSgd(imp.homestayIncomeSgd)}</dd></div>
              </dl>
              <div className="mt-5 space-y-4">
                {imp.goals.map((g) => <ProgressBar key={g.label} label={g.label} value={g.current} max={g.target} detail={`${formatNumber(g.current)} / ${formatNumber(g.target)}`} color="var(--color-terracotta-600)" />)}
              </div>
            </div>
          )}
          {home && (
            <Link href={`/homestays#${home.slug}`} className="card group block p-6 hover:ring-forest-700">
              <p className="eyebrow">Homestay</p>
              <p className="mt-2 font-serif text-xl text-forest-900">{home.name}</p>
              <p className="mt-2 text-sm text-muted">{home.beds} beds · {home.hostShare}% of the nightly fee to hosts</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-700">Meet the hosts <ArrowRight /></span>
            </Link>
          )}
          <Link href="/partner" className="block rounded-[var(--radius-card)] bg-forest-900 p-6 text-sand-100 hover:bg-forest-800">
            <p className="font-serif text-xl text-sand-50">Sponsor this community&apos;s next project</p>
            <p className="mt-2 text-sm text-forest-200">Companies and foundations can fund a roadmap step or send a team.</p>
          </Link>
        </aside>
      </div>

      <section className="bg-sand-200/60 py-16" aria-labelledby="progs-h">
        <div className="container-x">
          <h2 id="progs-h" className="mb-8 text-3xl">Programmes with this community</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{progs.map((p) => <ProgrammeCard key={p.slug} p={p} />)}</div>
        </div>
      </section>
    </>
  );
}
