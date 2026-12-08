import type { Metadata } from "next";
import Link from "next/link";
import { ProgrammeCard } from "@/components/cards";
import { Form } from "@/components/Form";
import { ArrowRight, CheckList, Faq, PageHeader, SampleBadge, Section, SectionHeading, SdgTag } from "@/components/ui";
import { faqs } from "@/content/faqs";
import { programmes } from "@/lib/content";
import { consentField, emailField, nameField, phoneField, sdgOptions } from "@/lib/formFields";

export const metadata: Metadata = {
  title: "For schools and universities",
  description: "Service-Learning Journeys for schools and universities in Singapore and the region: structured learning, safeguarding and community-led projects in Southeast Asia.",
  alternates: { canonical: "/schools" },
};

const framework = [
  { phase: "Before", title: "Prepare", items: ["Six preparation modules: the community, the SDGs, ethics of volunteering, cultural respect, safety, and project skills", "Parent briefing pack and risk assessment", "Student learning goals set with teachers"] },
  { phase: "During", title: "Serve and reflect", items: ["Daily project work supervised by local builders and staff", "Structured reflection prompts every evening", "Seminars connecting the project to the SDGs"] },
  { phase: "After", title: "Report and continue", items: ["Project report template for students", "Results shared back with the community", "Handover notes for the next school group"] },
];

const safety = [
  { title: "Safeguarding", body: "No unsupervised contact with children. Activities near schools are led by local teachers, in groups, in open spaces. No photographs of children." },
  { title: "Supervision", body: "Minimum 1:10 teacher-to-student ratio, plus a Voliday coordinator and local staff on every trip." },
  { title: "Insurance", body: "Travel insurance with medical evacuation cover is required. We review institutional policies as part of planning. [Placeholder: confirm Voliday's public liability cover.]" },
  { title: "Risk management", body: "Written risk assessment for every site and activity, an emergency plan with mapped clinics and hospitals, and a 24/7 duty line." },
  { title: "Health", body: "Allergy and medical information collected in advance; host families briefed on dietary needs; filtered water at every homestay." },
  { title: "Vetted partners", body: "Local staff and builders are contracted and briefed on our code of conduct. [Placeholder: describe background-check process.]" },
];

export default function SchoolsPage() {
  const sl = programmes.filter((p) => p.track === "service-learning");
  const outcomes = sl.flatMap((p) => (p.learningOutcomes ?? []).map((o) => ({ ...o, programme: p.title })));
  return (
    <>
      <PageHeader eyebrow="For schools & universities" title="Service-learning that's safe, structured and genuinely useful" lede="Service-Learning Journeys bring student groups back to the same communities each season, so each group builds on the last. Preparation, reflection and a project report are built in.">
        <div className="flex flex-wrap gap-3">
          <a href="#enquiry" className="btn-accent">Plan a custom trip <ArrowRight /></a>
          <Link href="/programmes?track=service-learning" className="btn-ghost">See sample journeys</Link>
        </div>
      </PageHeader>

      <Section labelledBy="fw-h">
        <SectionHeading id="fw-h" eyebrow="Service-learning framework" title="Before, during and after" lede="A complete learning cycle that fits Values-in-Action, CAS and university service-learning requirements." />
        <ol className="grid gap-6 md:grid-cols-3">
          {framework.map((f, i) => (
            <li key={f.phase} className="reveal card p-7" style={{ transitionDelay: `${i * 80}ms` }}>
              <p className="eyebrow">{f.phase} the trip</p>
              <h3 className="mt-2 text-2xl">{f.title}</h3>
              <div className="mt-5 text-sm"><CheckList items={f.items} /></div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white" id="safety" labelledBy="safe-h">
        <SectionHeading id="safe-h" eyebrow="Safety first" title="Safety, safeguarding, insurance and risk" lede="What teachers and parents need to know. A full risk assessment pack is shared with every confirmed school." />
        <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {safety.map((s) => (
            <div key={s.title} className="reveal rounded-[var(--radius-card)] bg-sand-100 p-6 ring-1 ring-sand-300">
              <dt className="font-serif text-xl text-forest-900">{s.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{s.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy="lo-h">
        <SectionHeading id="lo-h" eyebrow="Learning outcomes" title="Sample outcomes, mapped to the SDGs" action={<SampleBadge label="Sample outcomes" />} />
        <div className="overflow-x-auto rounded-[var(--radius-card)] ring-1 ring-sand-300">
          <table className="w-full min-w-[40rem] bg-sand-50 text-left text-sm">
            <caption className="sr-only">Sample learning outcomes by programme and SDG</caption>
            <thead className="bg-sand-200/80 text-xs uppercase tracking-wider text-muted">
              <tr><th scope="col" className="px-5 py-3">Students will be able to…</th><th scope="col" className="px-5 py-3">SDG</th><th scope="col" className="px-5 py-3">Programme</th></tr>
            </thead>
            <tbody className="divide-y divide-sand-300">
              {outcomes.map((o) => (
                <tr key={o.outcome + o.programme}>
                  <td className="px-5 py-4 font-medium">{o.outcome}</td>
                  <td className="px-5 py-4"><SdgTag n={o.sdg} /></td>
                  <td className="px-5 py-4 text-muted">{o.programme}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="sand" labelledBy="sl-h">
        <SectionHeading id="sl-h" eyebrow="Sample journeys" title="Service-Learning Journeys" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{sl.map((p) => <ProgrammeCard key={p.slug} p={p} />)}</div>
      </Section>

      <Section id="enquiry" labelledBy="enq-h">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow mb-3">Custom trip enquiry</p>
            <h2 id="enq-h" className="text-3xl leading-tight sm:text-4xl">Let&apos;s design a journey for your students</h2>
            <p className="lede mt-5">Tell us about your group. We&apos;ll suggest communities and projects that match your learning goals, dates and budget, and send a proposal with a full risk assessment outline.</p>
            <ul className="mt-8 space-y-2 text-sm text-muted">
              <li>• Reply within three working days</li>
              <li>• No commitment until you approve a written proposal</li>
              <li>• No payment taken online</li>
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] bg-sand-50 p-6 ring-1 ring-sand-300 sm:p-8">
            <Form
              formId="school-enquiry"
              submitLabel="Request a proposal"
              successTitle="Thank you, your enquiry is with our schools team"
              successBody="A schools coordinator will reply within three working days with initial options."
              fields={[
                { name: "institution", label: "Institution", type: "text", required: true, autoComplete: "organization" },
                nameField,
                emailField,
                phoneField,
                { name: "role", label: "Your role", type: "text", half: true, placeholder: "e.g. VIA coordinator" },
                { name: "groupSize", label: "Group size (students)", type: "number", required: true, half: true, min: 5 },
                { name: "ageRange", label: "Age range", type: "select", required: true, half: true, options: [{ value: "13-14", label: "13–14" }, { value: "15-16", label: "15–16" }, { value: "17-18", label: "17–18" }, { value: "university", label: "University (18+)" }] },
                { name: "dates", label: "Preferred dates or term", type: "text", half: true, placeholder: "e.g. June holidays 2027" },
                { name: "budget", label: "Budget per student (SGD)", type: "select", half: true, options: [{ value: "<500", label: "Under S$500" }, { value: "500-1000", label: "S$500–1,000" }, { value: "1000-2000", label: "S$1,000–2,000" }, { value: "2000+", label: "Over S$2,000" }, { value: "unsure", label: "Not sure yet" }] },
                { name: "sdgs", label: "SDG interests", type: "checkboxes", options: sdgOptions },
                { name: "message", label: "Learning goals or other details", type: "textarea" },
                consentField,
              ]}
            />
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="sfaq-h">
        <SectionHeading id="sfaq-h" eyebrow="FAQ" title="Questions from teachers" />
        <Faq items={faqs.filter((f) => f.category === "schools" || f.category === "safety")} />
      </Section>
    </>
  );
}
