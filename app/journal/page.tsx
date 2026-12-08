import type { Metadata } from "next";
import Link from "next/link";
import { Artwork } from "@/components/Artwork";
import { PageHeader, Section } from "@/components/ui";
import { articles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on community-led volunteer travel: our model, our ethics and how we measure impact.",
  alternates: { canonical: "/journal" },
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" });

export default function JournalPage() {
  return (
    <>
      <PageHeader eyebrow="Journal" title="Notes on doing this well" lede="Short essays on our model, our ethics and how we measure what matters." />
      <Section>
        <ul className="grid gap-8 md:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <article className="group relative">
                <Artwork image={a.image} className="aspect-[4/3] rounded-[var(--radius-card)]" />
                <p className="mt-5 text-sm text-muted"><time dateTime={a.date}>{fmt(a.date)}</time> · {a.readingMinutes} min read</p>
                <h2 className="mt-2 text-2xl leading-snug"><Link href={`/journal/${a.slug}`} className="after:absolute after:inset-0 group-hover:underline">{a.title}</Link></h2>
                <p className="mt-2 text-muted">{a.dek}</p>
              </article>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
