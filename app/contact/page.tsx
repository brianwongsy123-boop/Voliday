import type { Metadata } from "next";
import Link from "next/link";
import { Form } from "@/components/Form";
import { PageHeader, Section } from "@/components/ui";
import { site } from "@/content/site";
import { consentField, emailField, nameField } from "@/lib/formFields";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Voliday about programmes, schools, partnerships or anything else.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="We'd love to hear from you" lede="Questions about a programme, a school trip or a partnership? Send us a message." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl">Email</h2>
              <p className="mt-1"><a href={`mailto:${site.email}`} className="text-terracotta-700 underline underline-offset-4">{site.email}</a> <span className="text-xs text-muted">(placeholder)</span></p>
            </div>
            <div>
              <h2 className="text-xl">Based in</h2>
              <p className="mt-1 text-muted">{site.location}. [Placeholder: office address, if any.]</p>
            </div>
            <div>
              <h2 className="text-xl">Looking for something specific?</h2>
              <ul className="mt-2 space-y-1.5">
                <li><Link href="/schools#enquiry" className="text-terracotta-700 underline underline-offset-4">School &amp; university enquiries</Link></li>
                <li><Link href="/skills-expeditions#skills-match" className="text-terracotta-700 underline underline-offset-4">Skills match for professionals</Link></li>
                <li><Link href="/partner" className="text-terracotta-700 underline underline-offset-4">Community, NGO and company partnerships</Link></li>
              </ul>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] bg-sand-50 p-6 ring-1 ring-sand-300 sm:p-8">
            <Form
              formId="contact"
              submitLabel="Send message"
              successTitle="Thanks, your message is on its way"
              fields={[
                nameField,
                emailField,
                { name: "topic", label: "Topic", type: "select", required: true, options: [{ value: "programme", label: "A programme" }, { value: "school", label: "School or university trip" }, { value: "partnership", label: "Partnership" }, { value: "media", label: "Media" }, { value: "other", label: "Something else" }] },
                { name: "message", label: "Message", type: "textarea", required: true },
                consentField,
              ]}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
