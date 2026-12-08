import type { Metadata } from "next";
import { AseanMap } from "@/components/AseanMap";
import { CommunityCard } from "@/components/cards";
import { PageHeader } from "@/components/ui";
import { communities } from "@/lib/content";

export const metadata: Metadata = {
  title: "Partner communities",
  description: "Six sample partner communities across Laos, Cambodia, Indonesia, Vietnam, the Philippines and Thailand, each with its own long-term plan.",
  alternates: { canonical: "/communities" },
};

export default function CommunitiesPage() {
  return (
    <>
      <PageHeader eyebrow="Communities" title="Partnerships measured in years, not days" lede="Each community sets its own priorities, chooses its own projects and decides how visitors take part. These six partnerships are illustrative samples, described by region only." />
      <div className="container-x py-12 sm:py-16">
        <AseanMap />
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {communities.map((c) => <li key={c.slug} className="reveal"><CommunityCard c={c} /></li>)}
        </ul>
      </div>
    </>
  );
}
