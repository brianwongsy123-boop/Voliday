import Link from "next/link";
import type { Community, Programme } from "@/content/types";
import { COUNTRIES, getCommunity, formatPriceRange, programmesForCommunity } from "@/lib/content";
import { Artwork } from "./Artwork";
import { ArrowRight, SampleBadge, SdgTags, TrackBadge } from "./ui";
import { t } from "@/content/site";

export function ProgrammeCard({ p, headingLevel = "h3" }: { p: Programme; headingLevel?: "h2" | "h3" }) {
  const c = getCommunity(p.communitySlug)!;
  const H = headingLevel;
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[0_20px_40px_-20px_rgb(31_36_33/0.35)]">
      <div className="relative">
        <Artwork image={p.image} className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.02]" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <TrackBadge track={p.track} />
          {p.status === "coming-soon" && <span className="rounded-full bg-charcoal px-2.5 py-1 text-xs font-semibold text-white">{t("comingSoon")}</span>}
        </div>
        <SampleBadge className="absolute right-3 bottom-3" label="Sample" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm text-muted">
          {c.region} · <span className="font-medium text-charcoal">{COUNTRIES[c.country]}</span>
        </p>
        <H className="mt-2 text-xl leading-snug sm:text-2xl">
          <Link href={`/programmes/${p.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:rounded-[var(--radius-card)] after:focus-visible:outline-3 after:focus-visible:outline-terracotta-600">
            {p.title}
          </Link>
        </H>
        <div className="mt-4">
          <SdgTags list={p.sdgs} compact />
        </div>
        <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-sand-300 pt-4 text-sm">
          <div>
            <dt className="text-muted">Duration</dt>
            <dd className="font-medium">{p.durationLabel}</dd>
          </div>
          <div>
            <dt className="text-muted">Indicative price</dt>
            <dd className="font-medium">{formatPriceRange(p.priceSgd)}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

export function CommunityCard({ c }: { c: Community }) {
  const count = programmesForCommunity(c.slug).length;
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden">
      <div className="relative">
        <Artwork image={c.image} className="aspect-[16/10]" sizes="(min-width: 1024px) 30vw, 100vw" />
        <SampleBadge className="absolute top-3 left-3" label={t("sampleCommunity")} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{COUNTRIES[c.country]}</p>
        <h3 className="mt-2 text-xl leading-snug sm:text-2xl">
          <Link href={`/communities/${c.slug}`} className="after:absolute after:inset-0">{c.name}</Link>
        </h3>
        <p className="mt-2 text-sm font-medium text-forest-700">{c.focus}</p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{c.summary}</p>
        <div className="mt-5 flex items-center justify-between border-t border-sand-300 pt-4">
          <SdgTags list={c.sdgs} compact />
          <span className="flex items-center gap-1 text-sm font-semibold text-forest-900">
            {count} programme{count === 1 ? "" : "s"} <ArrowRight />
          </span>
        </div>
      </div>
    </article>
  );
}
