import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Community-led volunteer travel", title: site.tagline, subtitle: "Long-term partnerships with communities in Southeast Asia" });
}
