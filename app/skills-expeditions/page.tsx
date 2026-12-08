import type { Metadata } from "next";
import Link from "next/link";
import { ProgrammeCard } from "@/components/cards";
import { Form } from "@/components/Form";
import { ArrowRight, Faq, PageHeader, Section, SectionHeading } from "@/components/ui";
import { faqs } from "@/content/faqs";
import { programmes } from "@/lib/content";
import { consentField, countryOptions, emailField, nameField, sdgOptions } from "@/lib/formFields";

export const metadata: Metadata = {
  title: "Skills Expeditions for professionals",
  description: "Use your professional skills on a short, community-led expedition in Southeast Asia. Engineers, accountants, marketers, designers and more.",
  alternates: { canonical: "/skills-expeditions" },
};

const professions = [
  { title: "Engineers", body: "Design gravity-fed water systems, solar micro-grids and flood-safe structures with local technicians.", examples: ["Water system design", "Solar installation", "Structural review"] },
  { title: "Architects & planners", body: "Co-design homes and community spaces using local materials and building methods.", examples: ["Raised flood-safe homes", "Classroom layouts"] },
  { title: "Accountants & finance", body: "Help cooperatives build simple, transparent books that members can understand and run themselves.", examples: ["Cooperative ledgers", "Costing and pricing"] },
  { title: "Marketers & designers", body: "Help community enterprises tell their story in their own words and reach fair-paying buyers.", examples: ["Brand workshops", "Product photography"] },
  { title: "Healthcare workers", body: "Support community health priorities alongside local health staff, within local regulations.", examples: ["Coming soon: first aid training for host families"] },
  { title: "Tech & data", body: "Build simple tools for monitoring, bookings and record-keeping that work offline.", examples: ["Mangrove monitoring data", "Homestay booking tools"] },
];

export default function SkillsPage() {
  const skillsProgs = programmes.filter((p) => p.track === "skills");
  return (
    <>
      <PageHeader eyebrow="For professionals" title="Your skills, used where they're asked for" lede="Skills Expeditions are 4–6 day trips for small cohorts of professionals. You plan and design with the community and local staff. The community decides; you bring the expertise.">
        <div className="flex flex-wrap gap-3">
          <a href="#skills-match" className="btn-accent">Get matched <ArrowRight /></a>
          <Link href="/programmes?track=skills" className="btn-ghost">Browse expeditions</Link>
        </div>
      </PageHeader>

      <Section labelledBy="why-h">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow mb-3">Why skilled volunteering</p>
            <h2 id="why-h" className="text-3xl leading-tight sm:text-4xl">The most useful thing you can bring is what you already know</h2>
          </div>
          <div className="reveal prose-v text-lg text-muted">
            <p>Many volunteer trips ask people to do work that local people could do better, and be paid for. Skills Expeditions are different: they bring professional expertise that a community has specifically asked for and cannot easily get.</p>
            <p>You work alongside local staff, so the knowledge stays after you leave. Then student groups and local workers carry the plan forward on later visits.</p>
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="prof-h">
        <SectionHeading id="prof-h" eyebrow="Example projects by profession" title="Where professionals fit in" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {professions.map((p) => (
            <li key={p.title} className="reveal rounded-[var(--radius-card)] bg-sand-100 p-6 ring-1 ring-sand-300">
              <h3 className="text-xl">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              <ul className="mt-4 flex flex-wrap gap-2">{p.examples.map((e) => <li key={e} className="rounded-full bg-sand-50 px-3 py-1 text-xs font-medium ring-1 ring-sand-300">{e}</li>)}</ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="exp-h">
        <SectionHeading id="exp-h" eyebrow="Sample expeditions" title="Current Skills Expeditions" action={<Link href="/programmes?track=skills" className="btn-ghost">Filter all expeditions</Link>} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{skillsProgs.map((p) => <ProgrammeCard key={p.slug} p={p} />)}</div>
      </Section>

      <Section tone="sand" id="skills-match" labelledBy="match-h">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow mb-3">Skills match</p>
            <h2 id="match-h" className="text-3xl leading-tight sm:text-4xl">Tell us what you do. We&apos;ll find where it&apos;s needed.</h2>
            <p className="lede mt-5">We match professionals to needs that communities have identified. If nothing fits right now, we&apos;ll keep your profile and contact you when a community asks for your skills.</p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-sand-50 p-6 ring-1 ring-sand-300 sm:p-8">
            <Form
              formId="skills-match"
              submitLabel="Find my match"
              successTitle="Thanks, we've got your skills profile"
              successBody="We'll review it against current community needs and reply within five working days."
              fields={[
                nameField,
                emailField,
                { name: "profession", label: "Profession", type: "text", required: true, half: true, placeholder: "e.g. Civil engineer" },
                { name: "experience", label: "Years of experience", type: "select", required: true, half: true, options: ["0–2", "3–5", "6–10", "10+"].map((v) => ({ value: v, label: v })) },
                { name: "skills", label: "Key skills", type: "textarea", required: true, placeholder: "e.g. hydraulic modelling, AutoCAD, training junior engineers" },
                { name: "availability", label: "Availability", type: "radio", required: true, options: [{ value: "weekend", label: "Long weekend" }, { value: "week", label: "Up to a week" }, { value: "longer", label: "Longer" }, { value: "remote", label: "Remote support only" }] },
                { name: "sdgs", label: "Goals you care about", type: "checkboxes", options: sdgOptions },
                { name: "countries", label: "Preferred countries", type: "checkboxes", options: countryOptions },
                consentField,
              ]}
            />
          </div>
        </div>
      </Section>

      <Section labelledBy="faq-h">
        <SectionHeading id="faq-h" eyebrow="FAQ" title="Leave, costs and a typical day" />
        <Faq items={faqs.filter((f) => f.category === "professionals" || f.category === "costs")} />
      </Section>
    </>
  );
}
