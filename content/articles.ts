import type { Article } from "./types";

/** Sample journal articles about the model. No personal stories, testimonials or invented quotes. */
export const articles: Article[] = [
  {
    slug: "why-we-come-back",
    title: "Why we come back: the case for multi-year partnerships",
    dek: "One-off volunteer trips often leave half-finished projects behind. Here is how a multi-year model is designed to avoid that.",
    date: "2026-10-01",
    readingMinutes: 5,
    image: { key: "journalModel", alt: "Layered hills at dusk in warm terracotta and green tones" },
    body: [
      { type: "p", text: "A well-meaning group arrives, builds something in a week and leaves. A year later the pump is broken, nobody knows how to fix it and the next group starts a different project. Many people who work in community development will recognise this pattern." },
      { type: "h2", text: "Three kinds of visitor, one plan" },
      { type: "p", text: "Our model separates the work into stages, each matched to the people best placed to do it. Professionals on Skills Expeditions help the community plan and design. Student groups on Service-Learning Journeys help build and maintain the work over repeated visits. Every visitor stays in a community homestay, so households earn income throughout." },
      { type: "ul", items: ["The community defines the need and approves every design.", "Professionals plan and design with local staff.", "Students build and maintain, under local supervision.", "Homestays share income with every visit."] },
      { type: "h2", text: "Designing for the day we leave" },
      { type: "p", text: "Every project plan includes a handover: who will maintain the work, what skills they need, and how repairs will be paid for. Success means the community no longer needs us for that project." },
      { type: "quote", text: "Expertise, hands and income, coming back year after year." },
    ],
  },
  {
    slug: "what-we-will-never-do",
    title: "What we will never do",
    dek: "Our ethics are written down and non-negotiable. Here they are, and why each one matters.",
    date: "2026-10-15",
    readingMinutes: 4,
    image: { key: "journalEthics", alt: "Soft green rice terraces in morning light" },
    body: [
      { type: "p", text: "Volunteer travel has a mixed record. Some programmes have harmed the people they were meant to help. We think it is important to say clearly what we will not do." },
      { type: "ul", items: ["We will never run orphanage visits or 'orphanage tourism'.", "Visitors will never have unsupervised contact with children.", "We will never start a project the community has not asked for.", "We will never use photos of community members without their consent.", "We will never use images that present people as objects of pity."] },
      { type: "h2", text: "Why these lines matter" },
      { type: "p", text: "Child-protection organisations have documented how short-term visitors can contribute to harm in residential care settings. Unsupervised contact creates risk. Projects the community did not choose rarely last. Images taken without consent take away people's control of their own story." },
      { type: "p", text: "These rules apply to every programme, every visitor and every member of our team." },
    ],
  },
  {
    slug: "measuring-honestly",
    title: "Measuring impact honestly",
    dek: "Big numbers are easy to publish. We would rather publish useful ones. This is our approach to measurement.",
    date: "2026-11-02",
    readingMinutes: 4,
    image: { key: "journalMeasure", alt: "An abstract illustration of a ledger in muted green tones" },
    body: [
      { type: "p", text: "'People reached' can mean almost anything. We want our numbers to describe real outcomes that communities care about, and to be clear about what we do not know." },
      { type: "h2", text: "Principles" },
      { type: "ul", items: ["Measure what the community defines as success, such as households with water within a short walk.", "Count outputs and outcomes separately, and never present one as the other.", "Report income to host families as the amount actually paid, not projected.", "Publish our method alongside our numbers, including where data is incomplete."] },
      { type: "p", text: "The figures on this site are illustrative samples while the platform is in development. When we publish real data, each figure will link to how it was collected." },
    ],
  },
];
