import type { Metadata } from "next";
import Link from "next/link";
import { Artwork } from "@/components/Artwork";
import { ArrowRight, CheckList, PageHeader, SampleBadge, Section, SectionHeading } from "@/components/ui";
import { COUNTRIES, getCommunity, homestays } from "@/lib/content";

export const metadata: Metadata = {
  title: "Community homestays",
  description: "Every Voliday visitor stays with a host family, so communities earn from every trip. How the homestay model works, where the money goes, and our host standards.",
  alternates: { canonical: "/homestays" },
};

const standards = [
  { title: "Safety", items: ["Lockable guest room or sleeping area", "Fire extinguisher and first-aid kit in every home", "Emergency contacts posted; coordinator nearby at all times", "Hosts briefed on our code of conduct and safeguarding"] },
  { title: "Hygiene", items: ["Filtered or bottled drinking water", "Clean bedding for every guest", "Food-hygiene training for host cooks", "Clean toilet and washing facilities"] },
  { title: "Comfort", items: ["Mosquito nets and fans (or blankets in highland areas)", "Space to store your bags", "Dietary needs shared with hosts in advance", "A quiet place to rest after project work"] },
];

export default function HomestaysPage() {
  return (
    <>
      <PageHeader eyebrow="Community Homestays" title="Every visit pays the people who host it" lede="Instead of hotels in town, every visitor stays with a host family in the community. Hosts earn directly, guests learn more, and income continues between projects." />

      <Section labelledBy="model-h">
        <SectionHeading id="model-h" eyebrow="How it works" title="Where the homestay money goes" />
        <ol className="grid gap-6 md:grid-cols-4">
          {[
            ["Families apply", "Households choose to host. The community committee agrees who joins and sets a fair rotation so income is shared."],
            ["Standards & training", "Hosts are trained in food hygiene, safety and our code of conduct, and visited before their first guest."],
            ["Hosts are paid directly", "65–70% of each nightly homestay fee goes straight to the host household (sample figures)."],
            ["A share funds the community", "The rest pays for training, a coordinator and a community fund the committee manages."],
          ].map(([t, b], i) => (
            <li key={t} className="reveal border-t-2 border-terracotta-600 pt-5">
              <span className="font-serif text-4xl text-terracotta-500">{i + 1}</span>
              <h3 className="mt-3 text-xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{b}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white" labelledBy="hosts-h">
        <SectionHeading id="hosts-h" eyebrow="Host families" title="Meet the homestays" lede="Sample profiles. We never publish real names or photos of host families without their consent." action={<SampleBadge label="Sample profiles" />} />
        <div className="space-y-16">
          {homestays.map((h) => {
            const c = getCommunity(h.communitySlug)!;
            return (
              <article key={h.slug} id={h.slug} className="reveal grid gap-8 lg:grid-cols-[22rem_1fr]">
                <div>
                  <Artwork image={h.image} className="aspect-[4/3] rounded-[var(--radius-card)]" sizes="(min-width: 1024px) 22rem, 100vw" />
                  <p className="eyebrow mt-5">{COUNTRIES[c.country]} · {c.region}</p>
                  <h3 className="mt-1 text-2xl">{h.name}</h3>
                  <p className="mt-2 text-sm text-muted">{h.summary}</p>
                  <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
                    <div><dt className="text-muted">Beds</dt><dd className="font-semibold">{h.beds}</dd></div>
                    <div><dt className="text-muted">To hosts</dt><dd className="font-semibold">{h.hostShare}%</dd></div>
                    <div><dt className="text-muted">Per night</dt><dd className="font-semibold">S${h.nightlyCostSgd}</dd></div>
                  </dl>
                  <Link href={`/communities/${c.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-700 hover:underline">About the community <ArrowRight /></Link>
                </div>
                <div>
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {h.hosts.map((host) => (
                      <li key={host.label} className="rounded-xl bg-sand-100 p-5 ring-1 ring-sand-300">
                        <p className="font-serif text-lg text-forest-900">{host.label}</p>
                        <p className="mt-1 text-sm">{host.household}</p>
                        <dl className="mt-3 space-y-1 text-sm">
                          <div className="flex gap-2"><dt className="text-muted">Livelihood:</dt><dd>{host.livelihood}</dd></div>
                          <div className="flex gap-2"><dt className="text-muted">Rooms:</dt><dd>{host.rooms}</dd></div>
                          <div className="flex gap-2"><dt className="text-muted">Hosting since:</dt><dd>{host.hostingSince}</dd></div>
                        </dl>
                        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Likes to share</p>
                        <ul className="mt-1.5 flex flex-wrap gap-1.5">{host.shares.map((s) => <li key={s} className="rounded-full bg-sand-50 px-2.5 py-1 text-xs ring-1 ring-sand-300">{s}</li>)}</ul>
                      </li>
                    ))}
                  </ul>
                  <h4 className="mt-6 mb-3 font-sans text-sm font-semibold !text-charcoal">Amenities</h4>
                  <ul className="flex flex-wrap gap-2 text-sm">{h.amenities.map((a) => <li key={a} className="rounded-full bg-forest-100 px-3 py-1 text-forest-900">{a}</li>)}</ul>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="standards" labelledBy="std-h">
        <SectionHeading id="std-h" eyebrow="Host standards" title="Safety, hygiene and comfort" lede="Every homestay is checked before its first guest and reviewed each year. Guests can give feedback after every stay." />
        <div className="grid gap-6 md:grid-cols-3">
          {standards.map((s) => (
            <div key={s.title} className="card p-7">
              <h3 className="text-2xl">{s.title}</h3>
              <div className="mt-5 text-sm"><CheckList items={s.items} /></div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
