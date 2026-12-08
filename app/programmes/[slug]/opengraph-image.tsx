import { ogImage, ogSize } from "@/lib/og";
import { COUNTRIES, getCommunity, programmes, TRACKS } from "@/lib/content";

export const alt = "Voliday sample programme";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = programmes.find((x) => x.slug === slug)!;
  const c = getCommunity(p.communitySlug)!;
  return ogImage({ eyebrow: `${TRACKS[p.track].label} · Sample`, title: p.title, subtitle: `${c.region}, ${COUNTRIES[c.country]} · ${p.durationLabel}` });
}
