import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { sdgs } from "@/content/sdgs";
import { articles, communities, programmes } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/programmes", "/communities", "/skills-expeditions", "/schools", "/homestays", "/impact", "/approach", "/partner", "/sdgs", "/sdg-progress", "/plan-a-trip", "/journal", "/about", "/faq", "/contact"];
  const paths = [
    ...staticPaths,
    ...programmes.map((p) => `/programmes/${p.slug}`),
    ...communities.map((c) => `/communities/${c.slug}`),
    ...sdgs.map((s) => `/sdgs/${s.number}`),
    ...articles.map((a) => `/journal/${a.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8 }));
}
