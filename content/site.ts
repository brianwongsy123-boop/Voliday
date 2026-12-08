/**
 * Site-wide settings and UI strings.
 * Language-ready: UI strings live in `strings` keyed by locale. Add "zh" or "ms"
 * dictionaries here and route by locale later (see README, "Adding a language").
 */
export const site = {
  name: "Voliday",
  tagline: "Your skills. Their plan. Lasting change.",
  description:
    "Voliday builds long-term partnerships with communities in Southeast Asia. Communities set the plan; professionals, students and homestay guests return year after year to help deliver it.",
  // TODO: replace with the production domain
  url: "https://voliday.example",
  // PLACEHOLDER contact details: replace before launch
  email: "hello@voliday.example",
  location: "Singapore",
  socials: [] as { label: string; href: string }[],
  sampleNotice:
    "All communities, programmes, prices and impact figures on this site are illustrative sample content and do not represent real partnerships.",
};

export const nav = [
  { href: "/programmes", label: "Programmes" },
  { href: "/communities", label: "Communities" },
  { href: "/skills-expeditions", label: "For professionals" },
  { href: "/schools", label: "For schools" },
  { href: "/homestays", label: "Homestays" },
  { href: "/impact", label: "Impact" },
  { href: "/approach", label: "Our approach" },
];

export const footerNav = [
  { title: "Explore", links: [ { href: "/programmes", label: "Find a programme" }, { href: "/plan-a-trip", label: "Trip planner" }, { href: "/communities", label: "Communities" }, { href: "/sdgs", label: "SDG explorer" }, { href: "/sdg-progress", label: "SDG progress in Asia-Pacific" }, { href: "/homestays", label: "Homestays" } ] },
  { title: "Who it's for", links: [ { href: "/skills-expeditions", label: "Professionals" }, { href: "/schools", label: "Schools & universities" }, { href: "/partner", label: "Communities & NGOs" }, { href: "/partner#companies", label: "Companies & sponsors" } ] },
  { title: "Voliday", links: [ { href: "/about", label: "About" }, { href: "/approach", label: "Our approach & ethics" }, { href: "/impact", label: "Impact" }, { href: "/journal", label: "Journal" }, { href: "/faq", label: "FAQ" }, { href: "/contact", label: "Contact" } ] },
];

export type Locale = "en";
export const defaultLocale: Locale = "en";

export const strings = {
  en: {
    sampleBadge: "Sample programme",
    sampleCommunity: "Sample community",
    illustrative: "Illustrative figures",
    findProgramme: "Find a programme",
    forSchools: "For schools",
    enquire: "Enquire",
    joinInterest: "Join the interest list",
    comingSoon: "Coming soon",
    perPerson: "per person",
    from: "from",
    storyPlaceholder: "Participant story coming soon",
    skipToContent: "Skip to content",
  },
} as const;

export const t = (key: keyof (typeof strings)["en"], locale: Locale = defaultLocale) => strings[locale][key];
