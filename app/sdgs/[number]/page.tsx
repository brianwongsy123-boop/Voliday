import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProgrammeCard } from "@/components/cards";
import { ArrowRight, Breadcrumbs, SdgIcon, Section } from "@/components/ui";
import { sdgs } from "@/content/sdgs";
import { communities, programmesForSdg } from "@/lib/content";
import type { SdgNumber } from "@/content/types";

export const dynamicParams = false;
export function generateStaticParams() {
  return sdgs.map((s) => ({ number: String(s.number) }));
}

export async function generateMetadata({ params }: { params: Promise<{ number: string }> }): Promise<Metadata> {
  const { number } = await params;
  const s = sdgs.find((x) => String(x.number) === number);
  if (!s) return {};
  return { title: `SDG ${s.number}: ${s.name}`, description: s.plain, alternates: { canonical: `/sdgs/${s.number}` } };
}

export default async function SdgPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const s = sdgs.find((x) => String(x.number) === number);
  if (!s) notFound();
  const progs = programmesForSdg(s.number as SdgNumber);
  const comms = communities.filter((c) => c.sdgs.includes(s.number));
  const prev = sdgs.find((x) => x.number === s.number - 1);
  const next = sdgs.find((x) => x.number === s.number + 1);
  return (
    <>
      <header style={{ backgroundColor: s.color, color: s.textOnColor }}>
        <div className="container-x py-14 sm:py-20">
          <div className="[&_a]:!text-inherit [&_nav]:!text-inherit [&_span]:!text-inherit"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/sdgs", label: "SDGs" }, { label: `Goal ${s.number}` }]} /></div>
          <SdgIcon n={s.number as SdgNumber} size={160} decorative className="shadow-xl ring-4 ring-white/40" />
          <h1 className="mt-6 text-4xl sm:text-6xl" style={{ color: s.textOnColor }}>{s.name}</h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed">{s.plain}</p>
        </div>
      </header>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-2xl">How Voliday contributes</h2>
            <p className="mt-3 leading-relaxed text-muted">{s.howWeHelp ?? "This goal is not a current focus of our sample programmes. If your community or organisation works on it, we'd like to hear from you."}</p>
            {comms.length > 0 && (
              <>
                <h3 className="mt-8 mb-3 text-lg">Sample communities</h3>
                <ul className="space-y-2">{comms.map((c) => <li key={c.slug}><Link href={`/communities/${c.slug}`} className="inline-flex items-center gap-1.5 font-medium text-terracotta-700 hover:underline">{c.region} <ArrowRight /></Link></li>)}</ul>
              </>
            )}
          </div>
          <div>
            <h2 className="mb-6 text-2xl">Programmes addressing this goal</h2>
            {progs.length ? <div className="grid gap-6 sm:grid-cols-2">{progs.map((p) => <ProgrammeCard key={p.slug} p={p} />)}</div> : <p className="text-muted">No sample programmes yet. <Link href="/partner" className="font-medium text-terracotta-700 underline">Propose one</Link>.</p>}
          </div>
        </div>
        <nav aria-label="Other goals" className="mt-16 flex justify-between border-t border-sand-300 pt-6 text-sm font-medium">
          {prev ? <Link href={`/sdgs/${prev.number}`} className="hover:underline">← Goal {prev.number}: {prev.name}</Link> : <span />}
          {next ? <Link href={`/sdgs/${next.number}`} className="text-right hover:underline">Goal {next.number}: {next.name} →</Link> : <span />}
        </nav>
      </Section>
    </>
  );
}
