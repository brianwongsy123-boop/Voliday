import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Placeholder, Section, SectionHeading } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "About", description: "Voliday is a social enterprise building long-term, community-led partnerships in Southeast Asia.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About Voliday" title="Expertise, hands and income, coming back year after year" lede={`${site.name} is a social enterprise based in ${site.location}. We build long-term partnerships with communities in Southeast Asia, so communities become more self-sufficient, not more dependent.`} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="prose-v text-lg">
            <h2 className="!mt-0">Why we exist</h2>
            <p>Short-term volunteer trips are popular across the region, but many leave behind unfinished or unmaintained projects, and some cause harm. Communities often carry the cost of hosting without a say in what happens.</p>
            <p>We think there&apos;s a better model: the community sets the plan, professionals help design it, students help build and maintain it, and every visitor pays a host family. And we keep coming back.</p>
          </div>
          <div className="prose-v text-lg">
            <h2 className="!mt-0">How we&apos;re set up</h2>
            <p>[Placeholder: legal structure, registration number, governance and how surpluses are reinvested.]</p>
            <p>[Placeholder: founding story, written by the founders.]</p>
            <Link href="/approach" className="btn-ghost not-prose">Our approach and ethics</Link>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <SectionHeading eyebrow="Team" title="The people behind Voliday" />
        <div className="grid gap-6 md:grid-cols-3">
          <Placeholder title="Team profiles coming soon">We&apos;ll introduce our team, including our local coordinators, with their consent.</Placeholder>
          <Placeholder title="Advisers coming soon">Safeguarding, community development and education advisers.</Placeholder>
          <Placeholder title="Annual report coming soon">Our first annual report will be published here.</Placeholder>
        </div>
      </Section>
    </>
  );
}
