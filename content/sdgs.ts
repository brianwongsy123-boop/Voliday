import type { Sdg, SdgNumber } from "./types";

/**
 * The 17 Sustainable Development Goals with official colours.
 * `textOnColor` is chosen for WCAG AA contrast on each tile.
 * We use numbered colour tiles, never the UN emblem.
 */
export const sdgs: Sdg[] = [
  { number: 1, name: "No Poverty", color: "#E5243B", textOnColor: "#ffffff", plain: "Everyone should have enough income and resources to meet their basic needs.", howWeHelp: "Homestay fees and project work put income directly into host households and community funds." },
  { number: 2, name: "Zero Hunger", color: "#DDA63A", textOnColor: "#1f2421", plain: "Everyone should have reliable access to enough nutritious food, grown in ways that last.", howWeHelp: "We support cooperatives and farmers to improve yields, storage and fair access to markets." },
  { number: 3, name: "Good Health and Well-being", color: "#4C9F38", textOnColor: "#1f2421", plain: "People of all ages should be able to live healthy lives and get care when they need it." },
  { number: 4, name: "Quality Education", color: "#C5192D", textOnColor: "#ffffff", plain: "Every learner should have access to good schools, skilled teachers and lifelong learning.", howWeHelp: "We repair learning spaces, support community-run reading clubs and run digital skills workshops for adults." },
  { number: 5, name: "Gender Equality", color: "#FF3A21", textOnColor: "#000000", plain: "Women and girls should have equal rights, opportunities and a full say in decisions.", howWeHelp: "We partner with women-led enterprises, so that women set the direction and keep the income." },
  { number: 6, name: "Clean Water and Sanitation", color: "#26BDE2", textOnColor: "#1f2421", plain: "Everyone should have safe drinking water and decent sanitation close to home.", howWeHelp: "Engineers co-design water systems with villages; students help build and maintain them." },
  { number: 7, name: "Affordable and Clean Energy", color: "#FCC30B", textOnColor: "#1f2421", plain: "Everyone should have reliable, affordable power that does not harm the planet.", howWeHelp: "Electrical engineers help install and train local technicians to run small solar micro-grids." },
  { number: 8, name: "Decent Work and Economic Growth", color: "#A21942", textOnColor: "#ffffff", plain: "People should have fair, safe work and local economies that grow in a lasting way.", howWeHelp: "Professionals help local enterprises with finance, branding and market access; homestays create local jobs." },
  { number: 9, name: "Industry, Innovation and Infrastructure", color: "#FD6925", textOnColor: "#1f2421", plain: "Communities need roads, power, internet and other infrastructure that is resilient and inclusive." },
  { number: 10, name: "Reduced Inequalities", color: "#DD1367", textOnColor: "#ffffff", plain: "Opportunity should not depend on where you are born, your gender, ethnicity or income." },
  { number: 11, name: "Sustainable Cities and Communities", color: "#FD9D24", textOnColor: "#1f2421", plain: "Homes and settlements should be safe, affordable and able to withstand disasters.", howWeHelp: "We support flood-safe housing designed with residents and built using local methods." },
  { number: 12, name: "Responsible Consumption and Production", color: "#BF8B2E", textOnColor: "#1f2421", plain: "We should use resources carefully and produce goods in ways that do not waste or pollute.", howWeHelp: "We design low-impact trips and support eco-tourism that the community controls." },
  { number: 13, name: "Climate Action", color: "#3F7E44", textOnColor: "#ffffff", plain: "We need to cut emissions and help communities adapt to a changing climate.", howWeHelp: "Projects include mangrove restoration, climate-resilient farming and flood adaptation." },
  { number: 14, name: "Life Below Water", color: "#0A97D9", textOnColor: "#1f2421", plain: "Oceans, coasts and the life in them should be protected and used sustainably.", howWeHelp: "Mangrove planting and monitoring protect coastlines and fish nurseries." },
  { number: 15, name: "Life on Land", color: "#56C02B", textOnColor: "#1f2421", plain: "Forests, soils and wildlife on land should be protected and restored.", howWeHelp: "Restoration work is planned with local ecologists and monitored over several years." },
  { number: 16, name: "Peace, Justice and Strong Institutions", color: "#00689D", textOnColor: "#ffffff", plain: "Societies should be peaceful, fair and run by accountable institutions." },
  { number: 17, name: "Partnerships for the Goals", color: "#19486A", textOnColor: "#ffffff", plain: "Governments, businesses and communities need to work together to reach the goals.", howWeHelp: "Every project is a long-term partnership between a community, visitors, local staff and sponsors." },
];

/**
 * Official SDG icons (from sdgs.un.org) are stored in /public/sdg/sdg-<n>.jpg.
 * The UN allows the icons to be used for informational purposes, unaltered, with a
 * disclaimer (see SDG_DISCLAIMER). Fundraising or commercial use needs UN permission:
 * check https://www.un.org/sustainabledevelopment/news/communications-material/ before launch.
 * Set to false to fall back to Voliday's own numbered colour tiles.
 */
export const USE_OFFICIAL_SDG_ICONS = true;
export const sdgIcon = (n: SdgNumber) => `/sdg/sdg-${n}.jpg`;
export const SDG_DISCLAIMER =
  "The content of this website has not been approved by the United Nations and does not reflect the views of the United Nations or its officials or Member States. SDG icons are used for informational purposes only.";

export const getSdg = (n: SdgNumber): Sdg => sdgs.find((s) => s.number === n)!;

/** Goals Voliday currently works on (derived from programme data in lib/content.ts) */
export const FOCUS_SDGS: SdgNumber[] = [1, 2, 4, 5, 6, 7, 8, 11, 12, 13, 14, 15];
