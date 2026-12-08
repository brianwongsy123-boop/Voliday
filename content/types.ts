/**
 * Content types for the Voliday site.
 * Edit the data files in /content; components read from these shapes.
 * ALL communities, programmes, prices and impact numbers are ILLUSTRATIVE SAMPLE CONTENT.
 */

export type SdgNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17;

export interface Sdg {
  number: SdgNumber;
  /** Short official-style name, e.g. "Clean Water and Sanitation" */
  name: string;
  /** Official SDG colour (hex) */
  color: string;
  /** Text colour that passes contrast on `color` */
  textOnColor: string;
  /** One-line plain-language explanation */
  plain: string;
  /** How Voliday's model relates to this goal (optional; omitted for goals we do not work on) */
  howWeHelp?: string;
}

export type CountryCode = "LA" | "KH" | "ID" | "VN" | "PH" | "TH";
export type Track = "skills" | "service-learning" | "homestay";
export type GroupType = "solo" | "friends" | "school" | "university" | "company";
export type Difficulty = "easy" | "moderate" | "challenging";
export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface ImageRef {
  /** Key into content/images.ts */
  key: string;
  alt: string;
}

export interface RoadmapStep {
  /** e.g. "2024", "Phase 1", "Visit 3" */
  when: string;
  title: string;
  description: string;
  status: "done" | "in-progress" | "planned";
  /** Track that delivers this step */
  track?: Track;
}

export interface CommunityNeed {
  title: string;
  description: string;
  sdgs: SdgNumber[];
}

export interface Community {
  slug: string;
  /** Descriptive sample name, never a real village name */
  name: string;
  country: CountryCode;
  region: string;
  /** Approximate regional coordinates for the map (not a village location) */
  lat: number;
  lng: number;
  focus: string;
  sdgs: SdgNumber[];
  summary: string;
  /** The story framed as the community describes itself (sample text) */
  story: string[];
  needs: CommunityNeed[];
  currentProjects: { title: string; description: string; progress: number }[];
  roadmap: RoadmapStep[];
  image: ImageRef;
  partnerSince: number;
  /** Local team description (roles, not names) */
  localTeam: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  /** Optional short bullets */
  activities?: string[];
}

export interface CostSplit {
  communityProject: number;
  hostFamilies: number;
  localStaff: number;
  operations: number;
}

export interface Programme {
  slug: string;
  title: string;
  track: Track;
  communitySlug: string;
  homestaySlug: string;
  /** "available" opens the enquiry form; "coming-soon" shows an interest-list form */
  status: "available" | "coming-soon";
  summary: string;
  overview: string[];
  durationDays: number;
  /** Display label, e.g. "5 days / 4 nights" */
  durationLabel: string;
  months: Month[];
  groupTypes: GroupType[];
  groupSize: { min: number; max: number };
  difficulty: Difficulty;
  /** Professions / skill areas that suit this programme (filters + Skills Expeditions) */
  skills: string[];
  /** Indicative price range per person, SGD */
  priceSgd: { min: number; max: number };
  sdgs: SdgNumber[];
  whoFor: string[];
  skillsNeeded?: string[];
  learningOutcomes?: { outcome: string; sdg: SdgNumber }[];
  itinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  /** Percentages of the fee; must sum to 100 */
  costSplit: CostSplit;
  safety: string[];
  /** What this programme contributes to the community's long-term roadmap */
  roadmapContribution: { previous: string; thisVisit: string; next: string };
  image: ImageRef;
  ageMin?: number;
}

export interface HostFamily {
  /** Descriptive label only, no real names */
  label: string;
  household: string;
  livelihood: string;
  rooms: string;
  hostingSince: number;
  /** What hosts like to share with guests */
  shares: string[];
}

export interface Homestay {
  slug: string;
  name: string;
  communitySlug: string;
  summary: string;
  beds: number;
  amenities: string[];
  /** Share of the nightly fee that goes directly to the host household (%) */
  hostShare: number;
  nightlyCostSgd: number;
  hosts: HostFamily[];
  image: ImageRef;
}

export interface ImpactBySdg {
  sdg: SdgNumber;
  projects: number;
  volunteerHours: number;
}

export interface CommunityImpact {
  communitySlug: string;
  projectsCompleted: number;
  peopleReached: number;
  homestayIncomeSgd: number;
  volunteerHours: number;
  goals: { label: string; current: number; target: number; unit: string }[];
}

export interface ImpactData {
  asOf: string;
  totals: {
    projectsCompleted: number;
    peopleReached: number;
    homestayIncomeSgd: number;
    volunteerHours: number;
  };
  byCommunity: CommunityImpact[];
  bySdg: ImpactBySdg[];
}

export interface Article {
  slug: string;
  title: string;
  dek: string;
  date: string;
  readingMinutes: number;
  image: ImageRef;
  /** Body as simple blocks to avoid an MDX dependency */
  body: ({ type: "p"; text: string } | { type: "h2"; text: string } | { type: "ul"; items: string[] } | { type: "quote"; text: string })[];
}

export interface FaqItem {
  q: string;
  a: string;
  category: "general" | "professionals" | "schools" | "safety" | "costs" | "partners";
}
