import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Faq, PageHeader, Section } from "@/components/ui";
import { faqs } from "@/content/faqs";
import type { FaqItem } from "@/content/types";

export const metadata: Metadata = { title: "FAQ", description: "Answers to common questions about Voliday programmes, costs, safety and partnerships.", alternates: { canonical: "/faq" } };

const groups: { id: FaqItem["category"]; title: string }[] = [
  { id: "general", title: "General" },
  { id: "professionals", title: "For professionals" },
  { id: "schools", title: "For schools" },
  { id: "safety", title: "Safety" },
  { id: "costs", title: "Costs" },
  { id: "partners", title: "Partners" },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHeader eyebrow="FAQ" title="Frequently asked questions">
        <nav aria-label="FAQ sections"><ul className="flex flex-wrap gap-2">{groups.map((g) => <li key={g.id}><a href={`#${g.id}`} className="inline-block rounded-full bg-sand-200 px-4 py-2 text-sm font-medium hover:bg-sand-300">{g.title}</a></li>)}</ul></nav>
      </PageHeader>
      <Section>
        <div className="mx-auto max-w-4xl space-y-14">
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`}>
              <h2 id={`${g.id}-h`} className="mb-4 text-2xl sm:text-3xl">{g.title}</h2>
              <Faq items={faqs.filter((f) => f.category === g.id)} />
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
