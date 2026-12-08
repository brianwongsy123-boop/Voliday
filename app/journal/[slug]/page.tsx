import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Artwork } from "@/components/Artwork";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/ui";
import { site } from "@/content/site";
import { articles } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.dek, alternates: { canonical: `/journal/${a.slug}` }, openGraph: { type: "article", title: a.title, description: a.dek, publishedTime: a.date } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <article>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.dek, datePublished: a.date, publisher: { "@type": "Organization", name: site.name } }} />
      <header className="container-x max-w-4xl pt-12 sm:pt-16">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/journal", label: "Journal" }, { label: a.title }]} />
        <p className="text-sm text-muted"><time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" })}</time> · {a.readingMinutes} min read</p>
        <h1 className="mt-3 text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">{a.title}</h1>
        <p className="lede mt-5">{a.dek}</p>
      </header>
      <div className="container-x mt-10 max-w-5xl"><Artwork image={a.image} priority className="aspect-[2/1] rounded-[1.5rem]" sizes="(min-width: 1024px) 64rem, 100vw" /></div>
      <div className="container-x prose-v max-w-3xl py-14 text-lg">
        {a.body.map((b, i) =>
          b.type === "p" ? <p key={i}>{b.text}</p>
          : b.type === "h2" ? <h2 key={i}>{b.text}</h2>
          : b.type === "ul" ? <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>
          : <blockquote key={i} className="my-10 border-l-4 border-terracotta-500 pl-6 font-serif text-2xl leading-snug text-forest-900">{b.text}</blockquote>,
        )}
        <p className="mt-12 border-t border-sand-300 pt-6 text-base"><Link href="/journal" className="font-semibold text-terracotta-700 hover:underline">← All journal entries</Link></p>
      </div>
    </article>
  );
}
