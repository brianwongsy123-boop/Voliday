import type { SdgNumber } from "./types";

/**
 * REAL DATA: Asia-Pacific SDG progress, from UN ESCAP.
 *
 * Source: Asia and the Pacific SDG Progress Report 2025: Engaging communities to close
 * the evidence gap, Highlights (UN ESCAP, 2025).
 *
 * `progress` values are approximate. They were read from the report's
 * "Snapshot of progress so far" bar chart: the share of the distance from the 2015
 * baseline to the 2030 target that the region had covered by 2024. A goal on pace would
 * be about 60% of the way there by 2024 (9 of 15 years). `null` means ESCAP found too
 * few indicators to assess the goal.
 *
 * Figures cover the whole Asia-Pacific region (all ESCAP member States), not only ASEAN. Update this file when ESCAP publishes a new report.
 */
export const progressSource = {
  title: "Asia and the Pacific SDG Progress Report 2025: Engaging communities to close the evidence gap",
  publisher: "UN ESCAP",
  year: 2025,
  url: "https://www.unescap.org/kp/2025/asia-and-pacific-sdg-progress-report-2025",
  highlightsUrl: "https://repository.unescap.org/bitstream/handle/20.500.12870/7736/ESCAP-2025-FS-SDG-Progress-Report-Highlights.pdf",
};

/** Progress a goal would show by 2024 if it were on pace to meet its 2030 target (%) */
export const EXPECTED_BY_2024 = 60;

export const headlineFacts = [
  { value: "16 of 117", label: "targets with data are on track to be achieved by 2030 in Asia and the Pacific" },
  { value: "18", label: "targets are trending the wrong way and need urgent reversal, most of them linked to climate and disaster risk" },
  { value: "Goal 13", label: "Climate action is regressing at an alarming rate, driven by vulnerability to disasters and continued emissions" },
  { value: "54%", label: "of indicators have enough data (two or more data points) to measure a trend; over a third have no data" },
];

export type ProgressStatus = "regressing" | "far-too-slow" | "too-slow" | "insufficient-data";

export interface GoalProgress {
  sdg: SdgNumber;
  /** Approximate % of the way from 2015 to the 2030 target, by 2024. Negative = moving backwards. */
  progress: number | null;
}

export const goalProgress: GoalProgress[] = [
  { sdg: 1, progress: 25 },
  { sdg: 2, progress: 24 },
  { sdg: 3, progress: 29 },
  { sdg: 4, progress: 18 },
  { sdg: 5, progress: null },
  { sdg: 6, progress: 20 },
  { sdg: 7, progress: 20 },
  { sdg: 8, progress: 10 },
  { sdg: 9, progress: 32 },
  { sdg: 10, progress: 12 },
  { sdg: 11, progress: 13 },
  { sdg: 12, progress: 4 },
  { sdg: 13, progress: -25 },
  { sdg: 14, progress: 5 },
  { sdg: 15, progress: 15 },
  { sdg: 16, progress: null },
  { sdg: 17, progress: 12 },
];

export const statusOf = (p: number | null): ProgressStatus =>
  p === null ? "insufficient-data" : p < 0 ? "regressing" : p < 20 ? "far-too-slow" : "too-slow";

export const STATUS_LABEL: Record<ProgressStatus, string> = {
  regressing: "Going backwards",
  "far-too-slow": "Very slow",
  "too-slow": "Off track",
  "insufficient-data": "Not enough data",
};

/**
 * The most pressing goals, in priority order, where Voliday's programmes can contribute.
 * Each finding is taken from ESCAP's 2025 highlights.
 */
export const pressingGoals: { sdg: SdgNumber; escapStatus: string; finding: string; howWeRespond: string }[] = [
  {
    sdg: 13,
    escapStatus: "Regressing",
    finding: "The only goal moving backwards in the region. ESCAP describes it as regressing at an alarming rate, and most of the 18 targets in need of reversal relate to climate and disaster risk. The region also lags the rest of the world on this goal.",
    howWeRespond: "Mangrove restoration that protects coastlines, flood-safe homes and climate-resilient farming, all planned with communities.",
  },
  {
    sdg: 12,
    escapStatus: "Far too slow",
    finding: "One of the slowest-moving goals: ESCAP flags progress as far too slow.",
    howWeRespond: "Low-impact, community-controlled eco-tourism and homestays with guest limits and waste plans.",
  },
  {
    sdg: 14,
    escapStatus: "Lags behind the rest of the world",
    finding: "Very little progress since 2015, and the region lags behind the rest of the world.",
    howWeRespond: "Mangrove planting and long-term survival monitoring with coastal fishing communities.",
  },
  {
    sdg: 8,
    escapStatus: "Far too slow",
    finding: "Progress is far too slow, and the region lags behind the rest of the world.",
    howWeRespond: "Professionals help cooperatives and women-led enterprises with bookkeeping, pricing and branding; homestays create local income.",
  },
  {
    sdg: 4,
    escapStatus: "Far too slow",
    finding: "Progress is far too slow, according to ESCAP.",
    howWeRespond: "Classroom repairs and teacher-led reading clubs (never unsupervised contact with children), plus digital skills for adults.",
  },
];
