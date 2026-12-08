import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Terms of use", robots: { index: false }, alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of use" lede="Placeholder. Replace with terms reviewed by a qualified adviser before launch." />
      <Section>
        <div className="prose-v mx-auto max-w-3xl">
          <h2>Sample content</h2>
          <p>All communities, programmes, itineraries, prices and impact figures on this site are illustrative sample content. They do not represent real partnerships, offers or results, and nothing on this site is an offer to sell travel services.</p>
          <h2>To be completed before launch</h2>
          <ul>
            <li>Booking terms, deposits and cancellation (handled outside this website)</li>
            <li>Participant code of conduct and safeguarding commitments</li>
            <li>Insurance requirements and liability</li>
            <li>Intellectual property and use of community stories and images</li>
          </ul>
        </div>
      </Section>
    </>
  );
}
