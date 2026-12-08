import type { ImpactData } from "./types";

/**
 * ILLUSTRATIVE NUMBERS ONLY. These are sample figures to show how the impact tracker
 * will work. They are not real results. Replace with verified data before launch.
 * Totals are derived from byCommunity in lib/content.ts to keep them consistent.
 */
export const impact: Omit<ImpactData, "totals"> = {
  asOf: "Sample data",
  byCommunity: [
    { communitySlug: "luang-prabang-uplands", projectsCompleted: 2, peopleReached: 420, homestayIncomeSgd: 18600, volunteerHours: 2150, goals: [ { label: "Households within 150 m of a tap", current: 18, target: 64, unit: "households" }, { label: "Classrooms repaired", current: 0, target: 3, unit: "classrooms" } ] },
    { communitySlug: "siem-reap-rice-cooperative", projectsCompleted: 3, peopleReached: 610, homestayIncomeSgd: 26400, volunteerHours: 3820, goals: [ { label: "Members receiving monthly reports", current: 45, target: 120, unit: "members" }, { label: "Classrooms repaired", current: 1, target: 2, unit: "classrooms" } ] },
    { communitySlug: "riau-islands-mangroves", projectsCompleted: 5, peopleReached: 380, homestayIncomeSgd: 31200, volunteerHours: 5600, goals: [ { label: "Mangrove seedlings planted", current: 7400, target: 20000, unit: "seedlings" }, { label: "Monitoring plots active", current: 12, target: 20, unit: "plots" } ] },
    { communitySlug: "mekong-delta-resilience", projectsCompleted: 2, peopleReached: 150, homestayIncomeSgd: 14800, volunteerHours: 4100, goals: [ { label: "Flood-safe homes completed", current: 2, target: 5, unit: "homes" } ] },
    { communitySlug: "palawan-solar-villages", projectsCompleted: 1, peopleReached: 260, homestayIncomeSgd: 9200, volunteerHours: 640, goals: [ { label: "Households connected to micro-grid", current: 0, target: 45, unit: "households" }, { label: "Local technicians trained", current: 1, target: 4, unit: "technicians" } ] },
    { communitySlug: "chiang-rai-highland-crafts", projectsCompleted: 2, peopleReached: 85, homestayIncomeSgd: 11300, volunteerHours: 980, goals: [ { label: "Members using costing workbook", current: 22, target: 35, unit: "members" } ] },
  ],
  bySdg: [
    { sdg: 1, projects: 2, volunteerHours: 1400 },
    { sdg: 2, projects: 3, volunteerHours: 2600 },
    { sdg: 4, projects: 3, volunteerHours: 2900 },
    { sdg: 5, projects: 2, volunteerHours: 900 },
    { sdg: 6, projects: 2, volunteerHours: 1800 },
    { sdg: 7, projects: 1, volunteerHours: 640 },
    { sdg: 8, projects: 4, volunteerHours: 2300 },
    { sdg: 11, projects: 2, volunteerHours: 3100 },
    { sdg: 13, projects: 4, volunteerHours: 4200 },
    { sdg: 14, projects: 3, volunteerHours: 3300 },
    { sdg: 15, projects: 2, volunteerHours: 2100 },
  ],
};
