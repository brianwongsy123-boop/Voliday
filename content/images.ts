/**
 * IMAGE REGISTRY: the one place to swap images.
 *
 * Entries with `src` show a photo (stored in /public/images). Entries without `src`
 * fall back to a designed illustration. To replace a photo, drop a new file in
 * /public/images and point `src` at it; update `credit` and the alt text where the key is used.
 *
 * Current photos are from Unsplash (free to use under the Unsplash License,
 * https://unsplash.com/license). They are stock images, not photos of Voliday
 * communities or participants. Rules: no images of children, no "poverty imagery",
 * and only photos of real community members with documented consent.
 */
export type Motif = "hills" | "river" | "paddies" | "mangrove" | "coast" | "weave" | "solar" | "room" | "ledger" | "classroom" | "stilts";

export interface ImageEntry {
  src?: string;
  credit?: string;
  /** Default alt text, used where a component references the key directly */
  alt?: string;
  motif: Motif;
  /** [background, mid, foreground] for the illustrated fallback */
  palette: [string, string, string];
}

const fallback: Pick<ImageEntry, "motif" | "palette"> = { motif: "hills", palette: ["#e9ece8", "#7f9a77", "#1f3b2d"] };
const photo = (file: string, unsplashId: string, alt: string): ImageEntry => ({
  ...fallback,
  src: `/images/${file}.jpg`,
  credit: `Unsplash, https://unsplash.com/photos/${unsplashId}`,
  alt,
});

export const images: Record<string, ImageEntry> = {
  hero: photo("beach-cleanup", "1618477461853-cf6ed80faba5", "Two volunteers in caps and gloves collecting litter on a sandy beach"),
  laosHills: photo("laos-mountains", "1540611025311-01df3cef54b5", "Morning mist over forested hills and limestone peaks"),
  laosRiver: photo("architect-plans", "1503387762-592deb58ef4e", "An engineer sketching technical drawings at a desk"),
  cambodiaRice: photo("rice-fields", "1500382017468-9049fed747ef", "Golden fields stretching to the horizon at sunrise"),
  mangroves: photo("seedling-hands", "1542601906990-b4d3fb778b09", "Cupped hands holding soil and a young green seedling"),
  mekong: photo("crop-rows", "1586771107445-d3ca888129ff", "Young green crops growing in rows of dark soil"),
  mekongBuild: photo("volunteers-boxes", "1593113598332-cd288d649433", "Volunteers lifting and stacking boxes together"),
  palawanCoast: photo("palawan-lagoon", "1504214208698-ea1916a2195a", "Turquoise water between steep forested limestone cliffs"),
  weaving: photo("branding-workshop", "1531482615713-2afd69097998", "Two colleagues working together at a laptop in a busy workshop"),
  thaiTemple: photo("thai-temple", "1528181304800-259b08848526", "An ornate Lanna-style temple in northern Thailand"),
  crafts: photo("team-laptop", "1531545514256-b1400bc00f31", "Four colleagues gathered around a laptop, smiling"),
  ledger: photo("meeting-table", "1517048676732-d65bc937f952", "Colleagues taking notes around a wooden table"),
  solar: photo("electrician", "1621905251189-08b45d6a269e", "An electrician in a hard hat and gloves working on an electrical panel"),
  homestayInterior: photo("friends-sunset", "1511632765486-a01980e01a18", "Four friends with their arms around each other, watching the sun set over hills"),
  classroom: photo("classroom", "1580582932707-520aed937b7b", "An empty classroom with rows of desks and a chalkboard"),
  stiltHouse: photo("rice-fields", "1500382017468-9049fed747ef", "Golden fields stretching to the horizon at sunrise"),
  stiltSea: photo("longtail-boats", "1552465011-b4e21bf6e79a", "Wooden longtail boats on a turquoise beach beneath limestone cliffs"),
  journalModel: photo("hands-stack", "1582213782179-e0d53f98f2ca", "Several people stacking their hands together"),
  journalEthics: photo("hands-circle", "1531206715517-5c0ba140b2b8", "A circle of hands reaching into the centre"),
  journalMeasure: photo("seedling-pots", "1523348837708-15d4a09cfac2", "Seedlings sprouting in small pots, seen from above"),
  students: photo("students-group", "1517486808906-6ca8b3f04846", "Five young adults sitting together outdoors and smiling"),
  lecture: photo("lecture", "1524178232363-1fb2b075b655", "Adults listening to a presentation in a seminar room"),
  officeTeam: photo("office-team", "1556761175-b413da4baf72", "A team talking around a desk in a bright open-plan office"),
  solarField: photo("solar-field", "1509391366360-2e959784a276", "Rows of solar panels under a blue sky with white clouds"),
  halong: photo("halong-bay", "1528127269322-539801943592", "Limestone islands rising from a calm bay"),
};
