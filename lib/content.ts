import { communities } from "@/content/communities";
import { programmes } from "@/content/programmes";
import { homestays } from "@/content/homestays";
import { impact as impactRaw } from "@/content/impact";
import { articles } from "@/content/articles";
import { sdgs } from "@/content/sdgs";
import type { CountryCode, Difficulty, GroupType, ImpactData, Month, SdgNumber, Track } from "@/content/types";

export { communities, programmes, homestays, articles, sdgs };

export const COUNTRIES: Record<CountryCode, string> = {
  LA: "Laos",
  KH: "Cambodia",
  ID: "Indonesia",
  VN: "Vietnam",
  PH: "Philippines",
  TH: "Thailand",
};

export const TRACKS: Record<Track, { label: string; short: string; description: string; audience: string; href: string }> = {
  skills: { label: "Skills Expeditions", short: "Skills", description: "Professionals travel in small cohorts to plan and design solutions with the community.", audience: "For professionals", href: "/skills-expeditions" },
  "service-learning": { label: "Service-Learning Journeys", short: "Service-Learning", description: "School and university groups build and maintain projects over repeat visits, with structured learning and reflection.", audience: "For schools & universities", href: "/schools" },
  homestay: { label: "Community Homestays", short: "Homestay", description: "Every visitor stays with a host family, so the community earns from every trip.", audience: "For everyone", href: "/homestays" },
};

export const GROUP_TYPES: Record<GroupType, string> = {
  solo: "Solo",
  friends: "Friends",
  school: "School",
  university: "University",
  company: "Company",
};

export const DIFFICULTY: Record<Difficulty, string> = { easy: "Easy", moderate: "Moderate", challenging: "Challenging" };

export const MONTHS: Record<Month, string> = { 1: "Jan", 2: "Feb", 3: "Mar", 4: "Apr", 5: "May", 6: "Jun", 7: "Jul", 8: "Aug", 9: "Sep", 10: "Oct", 11: "Nov", 12: "Dec" };

export const DURATION_BUCKETS = [
  { id: "weekend", label: "Weekend (1–3 days)", test: (d: number) => d <= 3 },
  { id: "short", label: "4–6 days", test: (d: number) => d >= 4 && d <= 6 },
  { id: "long", label: "7+ days", test: (d: number) => d >= 7 },
] as const;

export const getCommunity = (slug: string) => communities.find((c) => c.slug === slug);
export const getProgramme = (slug: string) => programmes.find((p) => p.slug === slug);
export const getHomestay = (slug: string) => homestays.find((h) => h.slug === slug);
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const programmesForCommunity = (slug: string) => programmes.filter((p) => p.communitySlug === slug);
export const programmesForSdg = (n: SdgNumber) => programmes.filter((p) => p.sdgs.includes(n));
export const homestayForCommunity = (slug: string) => homestays.find((h) => h.communitySlug === slug);

/** SDGs that at least one programme addresses, sorted */
export const activeSdgs = (): SdgNumber[] =>
  Array.from(new Set(programmes.flatMap((p) => p.sdgs))).sort((a, b) => a - b) as SdgNumber[];

/** All skill tags used in programmes, for the finder filter */
export const allSkills = () => Array.from(new Set(programmes.flatMap((p) => p.skills))).sort();

export const impact: ImpactData = {
  ...impactRaw,
  totals: impactRaw.byCommunity.reduce(
    (t, c) => ({
      projectsCompleted: t.projectsCompleted + c.projectsCompleted,
      peopleReached: t.peopleReached + c.peopleReached,
      homestayIncomeSgd: t.homestayIncomeSgd + c.homestayIncomeSgd,
      volunteerHours: t.volunteerHours + c.volunteerHours,
    }),
    { projectsCompleted: 0, peopleReached: 0, homestayIncomeSgd: 0, volunteerHours: 0 },
  ),
};

export const formatSgd = (n: number) => `S$${n.toLocaleString("en-SG")}`;
export const formatPriceRange = (r: { min: number; max: number }) => `${formatSgd(r.min)}–${r.max.toLocaleString("en-SG")}`;
export const formatNumber = (n: number) => n.toLocaleString("en-SG");

/** Dev-time guard: cost splits must sum to 100 and references must resolve. */
if (process.env.NODE_ENV !== "production") {
  for (const p of programmes) {
    const s = p.costSplit;
    const total = s.communityProject + s.hostFamilies + s.localStaff + s.operations;
    if (total !== 100) console.warn(`[content] ${p.slug}: costSplit sums to ${total}, expected 100`);
    if (!getCommunity(p.communitySlug)) console.warn(`[content] ${p.slug}: unknown community ${p.communitySlug}`);
    if (!getHomestay(p.homestaySlug)) console.warn(`[content] ${p.slug}: unknown homestay ${p.homestaySlug}`);
  }
}
