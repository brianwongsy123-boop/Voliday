import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SdgIcon, Section } from "@/components/ui";
import { SDG_DISCLAIMER, sdgs } from "@/content/sdgs";
import { programmesForSdg } from "@/lib/content";

export const metadata: Metadata = {
  title: "SDG explorer",
  description: "The 17 Sustainable Development Goals in plain language, and which Voliday sample programmes address each one.",
  alternates: { canonical: "/sdgs" },
};

export default function SdgsPage() {
  return (
    <>
      <PageHeader eyebrow="SDG explorer" title="The 17 goals, in plain language" lede="The Sustainable Development Goals are a shared global plan agreed by UN member states in 2015. Select any goal to see what it means and which programmes address it.">
        <Link href="/sdg-progress" className="btn-primary">See where Asia-Pacific is falling behind</Link>
      </PageHeader>
      <Section>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sdgs.map((s) => {
            const count = programmesForSdg(s.number).length;
            return (
              <li key={s.number}>
                <Link href={`/sdgs/${s.number}`} className="group flex h-full overflow-hidden rounded-[var(--radius-card)] bg-sand-50 ring-1 ring-sand-300 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]">
                  <span className="shrink-0 p-3"><SdgIcon n={s.number} size={84} decorative /></span>
                  <span className="py-4 pr-5">
                    <span className="block font-serif text-lg leading-snug text-forest-900">{s.name}</span>
                    <span className="mt-1 block text-sm text-muted">{s.plain}</span>
                    <span className="mt-3 block text-xs font-semibold text-terracotta-700">{count ? `${count} sample programme${count === 1 ? "" : "s"}` : "Not a current focus"}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 text-xs text-muted">{SDG_DISCLAIMER} Voliday is not affiliated with or endorsed by the United Nations.</p>
      </Section>
    </>
  );
}
