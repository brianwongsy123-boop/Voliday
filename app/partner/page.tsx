import type { Metadata } from "next";
import { Form } from "@/components/Form";
import { PageHeader, Placeholder, Section } from "@/components/ui";
import { consentField, countryOptions, emailField, nameField, phoneField, sdgOptions } from "@/lib/formFields";

export const metadata: Metadata = {
  title: "Partner with us",
  description: "Communities and NGOs can propose a need or partnership. Companies and sponsors can fund a community project or send a team.",
  alternates: { canonical: "/partner" },
};

export default function PartnerPage() {
  return (
    <>
      <PageHeader eyebrow="Partner with us" title="Long-term partnerships start with a conversation" lede="Whether you represent a community, a local NGO or a company, we'd like to hear from you. We start with listening, not commitments.">
        <div className="flex flex-wrap gap-3">
          <a href="#communities" className="btn-primary">Communities & NGOs</a>
          <a href="#companies" className="btn-ghost">Companies & sponsors</a>
        </div>
      </PageHeader>

      <Section id="communities" labelledBy="comm-h">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow mb-3">For communities & local NGOs</p>
            <h2 id="comm-h" className="text-3xl leading-tight sm:text-4xl">Propose a need or partnership</h2>
            <p className="lede mt-5">Tell us what your community wants to achieve. If we&apos;re a good fit, we&apos;ll arrange listening visits before anything is agreed.</p>
            <ol className="mt-8 space-y-4">
              {["You tell us about your community and its priorities", "We talk, and visit if it makes sense", "Your community decides whether to partner, and on what terms", "Together we draft a multi-year plan"].map((s, i) => (
                <li key={s} className="flex gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest-900 font-serif text-sm text-sand-50">{i + 1}</span><span className="pt-1">{s}</span></li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted">We can arrange conversations in local languages. [Placeholder: list supported languages.]</p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-sand-50 p-6 ring-1 ring-sand-300 sm:p-8">
            <Form
              formId="community-partner"
              submitLabel="Send proposal"
              successTitle="Thank you for reaching out"
              successBody="Our partnerships team will contact you within five working days to arrange a conversation."
              fields={[
                { name: "organisation", label: "Community or organisation name", type: "text", required: true },
                { name: "orgType", label: "You are…", type: "radio", required: true, options: [{ value: "community", label: "A community leader or committee" }, { value: "ngo", label: "A local NGO" }, { value: "other", label: "Other" }] },
                nameField,
                emailField,
                phoneField,
                { name: "country", label: "Country", type: "select", required: true, half: true, options: [...countryOptions, { value: "other", label: "Other ASEAN country" }] },
                { name: "region", label: "Region or province", type: "text", half: true },
                { name: "need", label: "What does your community want to achieve?", type: "textarea", required: true, hint: "In your own words. There are no wrong answers." },
                { name: "sdgs", label: "Related goals (optional)", type: "checkboxes", options: sdgOptions },
                consentField,
              ]}
            />
          </div>
        </div>
      </Section>

      <Section tone="sand" id="companies" labelledBy="co-h">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow mb-3">For companies & sponsors</p>
            <h2 id="co-h" className="text-3xl leading-tight sm:text-4xl">Fund a project or send a team</h2>
            <p className="lede mt-5">Sponsor a step on a community&apos;s roadmap, send a team of professionals on a Skills Expedition, or both. You&apos;ll receive clear reporting on what your support achieved.</p>
            <ul className="mt-8 space-y-4">
              <li className="rounded-xl bg-sand-50 p-5 ring-1 ring-sand-300"><p className="font-serif text-lg text-forest-900">Fund a project</p><p className="mt-1 text-sm text-muted">Pay for materials and local labour for a community-chosen project, such as a water tank or solar array.</p></li>
              <li className="rounded-xl bg-sand-50 p-5 ring-1 ring-sand-300"><p className="font-serif text-lg text-forest-900">Send a team</p><p className="mt-1 text-sm text-muted">A private Skills Expedition matched to your team&apos;s expertise.</p></li>
              <li className="rounded-xl bg-sand-50 p-5 ring-1 ring-sand-300"><p className="font-serif text-lg text-forest-900">Multi-year partnership</p><p className="mt-1 text-sm text-muted">Commit to one community over several years.</p></li>
            </ul>
            <Placeholder title="Partner logos coming soon" className="mt-8">We will only show logos of confirmed partners, with permission.</Placeholder>
          </div>
          <div className="rounded-[var(--radius-card)] bg-sand-50 p-6 ring-1 ring-sand-300 sm:p-8">
            <Form
              formId="company-partner"
              submitLabel="Start the conversation"
              successTitle="Thank you, we'll be in touch"
              successBody="Our partnerships team will reply within three working days."
              fields={[
                { name: "company", label: "Company or foundation", type: "text", required: true, autoComplete: "organization" },
                nameField,
                emailField,
                { name: "jobTitle", label: "Job title", type: "text", half: true, autoComplete: "organization-title" },
                phoneField,
                { name: "interest", label: "Interested in", type: "checkboxes", required: true, options: [{ value: "fund", label: "Funding a project" }, { value: "team", label: "Sending a team" }, { value: "multi-year", label: "Multi-year partnership" }, { value: "unsure", label: "Not sure yet" }] },
                { name: "teamSize", label: "Approximate team size", type: "select", half: true, options: ["1–5", "6–10", "11–20", "20+", "N/A"].map((v) => ({ value: v, label: v })) },
                { name: "budget", label: "Indicative budget (SGD)", type: "select", half: true, options: ["Under 10,000", "10,000–50,000", "50,000–100,000", "Over 100,000", "Prefer to discuss"].map((v) => ({ value: v, label: v })) },
                { name: "sdgs", label: "Goals your organisation focuses on", type: "checkboxes", options: sdgOptions },
                { name: "message", label: "Tell us more", type: "textarea" },
                consentField,
              ]}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
