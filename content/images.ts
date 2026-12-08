/**
 * IMAGE REGISTRY: the one place to swap images.
 *
 * Each key renders a designed, illustrated placeholder (duotone landscape motif)
 * until you set `src`. To use a real photo:
 *   1. Put the file in /public/images (e.g. /public/images/laos-hills.jpg), or use a remote URL
 *      (remote hosts must be added to `images.remotePatterns` in next.config.ts).
 *   2. Set `src: "/images/laos-hills.jpg"` and fill in `credit`.
 * Rules: no images of children, no "poverty imagery", and only photos of community
 * members with documented consent.
 */
export type Motif = "hills" | "river" | "paddies" | "mangrove" | "coast" | "weave" | "solar" | "room" | "ledger" | "classroom" | "stilts";

export interface ImageEntry {
  src?: string;
  credit?: string;
  motif: Motif;
  /** [sky/background, mid, foreground] */
  palette: [string, string, string];
}

export const images: Record<string, ImageEntry> = {
  hero: { motif: "hills", palette: ["#e9dcc6", "#6f8a6a", "#1f3b2d"] },
  laosHills: { motif: "hills", palette: ["#e4dccb", "#7f9a77", "#2a4a35"] },
  laosRiver: { motif: "river", palette: ["#dfe3d6", "#8aa38a", "#2f4f3e"] },
  cambodiaRice: { motif: "paddies", palette: ["#f0d9a8", "#b9a14f", "#4d5a2a"] },
  mangroves: { motif: "mangrove", palette: ["#d7e6e1", "#5f9a8b", "#1e4a43"] },
  mekong: { motif: "river", palette: ["#efdcc0", "#b98b5a", "#4a3a26"] },
  palawanCoast: { motif: "coast", palette: ["#dcebe8", "#4fa3a0", "#20514f"] },
  weaving: { motif: "weave", palette: ["#efe3d0", "#b5523b", "#26375a"] },
  crafts: { motif: "weave", palette: ["#e7e2d8", "#3f5a86", "#8d3b2b"] },
  ledger: { motif: "ledger", palette: ["#efe6d6", "#c9a77a", "#3b3a33"] },
  solar: { motif: "solar", palette: ["#f3e2b8", "#d39b3a", "#2c3e4a"] },
  homestayInterior: { motif: "room", palette: ["#efe1cb", "#b98a5e", "#4b3424"] },
  classroom: { motif: "classroom", palette: ["#ece3d1", "#a7b48d", "#3d4a35"] },
  stiltHouse: { motif: "stilts", palette: ["#efe0b8", "#9db06a", "#4a3a26"] },
  stiltSea: { motif: "stilts", palette: ["#d9eae8", "#5fa6b0", "#2b4b52"] },
  journalModel: { motif: "hills", palette: ["#eadfcd", "#c0704e", "#2d3e33"] },
  journalEthics: { motif: "paddies", palette: ["#e9e3d3", "#8e9c6d", "#2e3b2b"] },
  journalMeasure: { motif: "ledger", palette: ["#e8e4da", "#7d9a8b", "#25332d"] },
};
