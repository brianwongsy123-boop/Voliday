import type { Metadata } from "next";
import Link from "next/link";
import { CheckList, PageHeader, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our approach and ethics",
  description: "Community-led principles, safeguarding policy summary, what we will never do, and how communities give feedback.",
  alternates: { canonical: "/approach" },
};

const principles = [
  ["Communities lead", "The community chooses its priorities, approves every design and can pause or end a partnership at any time."],
  ["Local people, local jobs", "Every trip is led by local coordinators, with local builders, technicians, interpreters and guides paid fair rates."],
  ["Skills, not just hands", "Visitors do work the community has asked for and cannot easily source locally, never work that takes paid jobs away."],
  ["Long term by design", "Partnerships last several years. Each visit builds on the last, and every project plans for handover."],
  ["Transparent money", "Every programme publishes how its fee is split between the community project, host families, local staff and operations."],
  ["Dignity in every story", "We tell stories with communities, not about them, and only with consent."],
];

const never = [
  "Run orphanage visits or any activity in residential care for children",
  "Allow unsupervised contact between visitors and children",
  "Let visitors teach or take sole charge of children",
  "Start a project the community has not asked for",
  "Use photos of community members without their informed consent",
  "Use images that present people as objects of pity",
  "Take payment or donations without a written agreement",
];

export default function ApproachPage() {
  return (
    <>
      <PageHeader eyebrow="Our approach" title="Ethics are not a section of our website. They're how we decide everything." lede="These principles apply to every programme, every visitor and every member of the Voliday team." />

      <Section labelledBy="princ-h">
        <SectionHeading id="princ-h" eyebrow="Principles" title="Community-led, in practice" />
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-sand-300 ring-1 ring-sand-300 md:grid-cols-2 lg:grid-cols-3">
          {principles.map(([t, b]) => (
            <li key={t} className="bg-sand-50 p-7">
              <h3 className="text-xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{b}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" id="safeguarding" labelledBy="safe-h">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">Safeguarding policy summary</p>
            <h2 id="safe-h" className="text-3xl leading-tight sm:text-4xl">Keeping children and adults at risk safe</h2>
            <div className="prose-v mt-6 text-muted">
              <p>Our safeguarding policy applies to staff, volunteers, partners and contractors. Every participant agrees to our code of conduct before travelling.</p>
              <p>[Placeholder: link to the full safeguarding policy, the designated safeguarding lead's role, and the reporting procedure, once finalised and reviewed by a qualified adviser.]</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              ["No unsupervised contact", "Visitors are never alone with children. Activities near schools are led by local teachers, in groups, in open spaces."],
              ["Photography", "No photos of children. Photos of adults only with informed consent; community groups can set their own rules."],
              ["Code of conduct", "Signed by every participant, covering behaviour, alcohol, social media and respect for local customs."],
              ["Reporting concerns", "Any concern can be raised confidentially with the trip coordinator or a designated safeguarding lead, and is always followed up."],
              ["Screening", "[Placeholder: describe background checks for staff and for adults working with school groups.]"],
            ].map(([t, b]) => (
              <div key={t} className="rounded-xl bg-sand-100 p-5 ring-1 ring-sand-300">
                <h3 className="font-serif text-lg text-forest-900">{t}</h3>
                <p className="mt-1 text-sm text-muted">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="never-h">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow mb-3">Non-negotiable</p>
            <h2 id="never-h" className="text-3xl leading-tight sm:text-4xl">What we will never do</h2>
            <Link href="/journal/what-we-will-never-do" className="btn-ghost mt-8">Why these lines matter</Link>
          </div>
          <div className="text-lg"><CheckList items={never} variant="cross" /></div>
        </div>
      </Section>

      <Section tone="sand" labelledBy="fb-h">
        <SectionHeading id="fb-h" eyebrow="Accountability" title="How communities give feedback" />
        <ol className="grid gap-6 md:grid-cols-4">
          {[
            ["After every visit", "The community committee reviews each visit with the local coordinator: what worked, what didn't, what to change."],
            ["Anonymous channel", "Community members can raise concerns anonymously through a local, trusted contact independent of the trip team."],
            ["Annual review", "Once a year the community reviews the whole partnership and can change priorities or end it."],
            ["We publish changes", "We report what we changed in response to feedback in our annual update."],
          ].map(([t, b], i) => (
            <li key={t} className="border-t-2 border-forest-900 pt-5">
              <span className="font-serif text-3xl text-terracotta-600">{i + 1}</span>
              <h3 className="mt-2 text-xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{b}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
