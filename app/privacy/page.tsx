import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy policy", robots: { index: false }, alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" lede="Placeholder. This page must be replaced with a privacy policy reviewed by a qualified adviser before launch (for example, against Singapore's PDPA)." />
      <Section>
        <div className="prose-v mx-auto max-w-3xl">
          <h2>What this preview site does today</h2>
          <p>Forms on this preview site do not send data to any server. Submissions are stored only in your own browser&apos;s local storage, so you can see how the forms work. You can clear them by clearing site data in your browser.</p>
          <p>We use Vercel Web Analytics to count page views and see which pages are visited. It does not use cookies and does not identify individual visitors. This site does not use advertising cookies.</p>
          <h2>To be completed before launch</h2>
          <ul>
            <li>Who we are and how to contact our data protection officer</li>
            <li>What personal data we collect and why</li>
            <li>How long we keep it, and who we share it with (e.g. form and email providers)</li>
            <li>How we handle photos and consent for community members</li>
            <li>Your rights to access and correct your data</li>
          </ul>
        </div>
      </Section>
    </>
  );
}
