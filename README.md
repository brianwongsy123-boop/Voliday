# Voliday website

Marketing and programme-discovery site for **Voliday**: community-led volunteer travel in Southeast Asia.

> **All communities, programmes, prices and impact figures in this repository are illustrative sample content.** They are labelled as such on the site. Replace them before launch.

Built with Next.js (App Router), TypeScript and Tailwind CSS. Every page is statically generated (69 pages at build time).

---

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

| Command | What it does |
|---|---|
| `npm run build` | Production build (type-checks and pre-renders every page) |
| `npm start` | Serve the production build |
| `npm run lint` | Type-check only (`tsc --noEmit`) |
| `npm run gen:map` | Regenerate the SVG map from Natural Earth data (rarely needed) |

---

## Edit content (no component changes needed)

All content lives in **`/content`** as typed TypeScript files. The types are in `content/types.ts`, so your editor will flag missing or misspelt fields, and `npm run build` will fail if something is wrong.

| File | What's in it |
|---|---|
| `content/site.ts` | Site name, tagline, contact email, sample-content notice, navigation, UI strings |
| `content/communities.ts` | Partner communities: story, needs, current projects, roadmap, map coordinates |
| `content/programmes.ts` | Programmes: itinerary, prices (SGD), group size, SDGs, cost split, safety, learning outcomes |
| `content/homestays.ts` | Homestays and host family profiles |
| `content/impact.ts` | Impact tracker figures per community and per SDG (totals are calculated automatically) |
| `content/sdgs.ts` | The 17 SDGs: names, official colours, plain-language explanations |
| `content/articles.ts` | Journal articles (simple blocks: paragraph, heading, list, quote) |
| `content/faqs.ts` | FAQ entries, grouped by category |
| `content/images.ts` | **The image registry.** Swap any image here (see below) |
| `content/sdgProgress.ts` | **Real data:** Asia-Pacific SDG progress from UN ESCAP's 2025 report, and the "most pressing" goals shown on the home page and `/sdg-progress` |

### Common tasks

- **Add a programme:** copy an entry in `content/programmes.ts`, change the `slug`, and point `communitySlug` / `homestaySlug` at existing entries. The detail page, finder, sitemap, OG image and quiz pick it up automatically. In development, the console warns if the `costSplit` doesn't add up to 100 or a slug reference is broken.
- **Mark a programme "coming soon":** set `status: "coming-soon"`. Its page then shows an interest-list form instead of an enquiry form.
- **Add a community:** add an entry to `content/communities.ts` with approximate `lat`/`lng`. It appears on the map automatically.
- **Change the tagline or contact email:** edit `content/site.ts`.

### Swapping images

Photos live in `public/images/` and are listed in `content/images.ts`. The current photos are Unsplash stock images (free under the Unsplash License), labelled on the site as stock: they are not Voliday participants or communities. Any key without a `src` falls back to a designed illustration. To change one:

1. Put the photo in `public/images/` (e.g. `public/images/laos-hills.jpg`).
2. Add `src: "/images/laos-hills.jpg"` (and a `credit`) to that key.
3. Update the `alt` text where the image key is used in `/content`.

For remote images (e.g. Unsplash), also add the host to `images.remotePatterns` in `next.config.ts`.

### Background videos and scroll effects

- **Videos** are in `public/videos/`. Each clip has a `.webm` (smaller), an `.mp4` (for Safari) and a `-poster.jpg` (shown before the video plays and for anyone who doesn't get video).
  - `hero-forest`: "Slow aerial tour through a mist covered forest" (Mixkit clip 28342).
  - `coast`: "Tropical island landscape view" (Mixkit clip 4692).
  - Both are under the Mixkit Stock Video Free License. They are generic landscapes, not Voliday communities.
- To swap a clip, keep the file names or change the `src` passed to `<BackgroundVideo>` in `app/page.tsx`. Keep each file under about 1.5 MB: 1280px wide, 10–12 seconds, no audio. For example:
  `ffmpeg -i in.mp4 -an -t 12 -vf scale=1280:-2 -c:v libx264 -crf 30 -movflags +faststart out.mp4`
- `components/BackgroundVideo.tsx` loads the video only after the page has loaded and pauses it when it's off screen. It has a visible pause button, and it is skipped for people who prefer reduced motion or have Data Saver on.
- `components/ScrollFx.tsx` sets a `--p` scroll-progress value on any element with `data-scroll`. The effects themselves (hero parallax, the expanding video window, sliding words, image parallax) are plain CSS in `app/globals.css`, under "Scroll-linked effects".
- `.reveal` elements fade in as they scroll into view. Add `reveal-left`, `reveal-right` or `reveal-zoom` for a different entrance.
- Statistic figures count up the first time they come into view (`components/CountUp.tsx`).
- With reduced motion turned on, all of this switches off and the page shows still images.

### SDG icons

The official SDG icons (from sdgs.un.org) are in `public/sdg/`. The UN permits their informational use, unaltered and with a disclaimer (shown in the footer, set in `content/sdgs.ts`). Fundraising or commercial use needs UN permission, so check the UN's [SDG communications guidelines](https://www.un.org/sustainabledevelopment/news/communications-material/) before launch. Set `USE_OFFICIAL_SDG_ICONS = false` in `content/sdgs.ts` to switch back to Voliday's own colour tiles.

**Image rules:** no images of children, no "poverty imagery", and only photos of community members with documented consent.

---

## Forms

Every form (programme enquiry, interest list, skills match, school enquiry, community and company partnership, contact, newsletter) sends its data through **one function: `submitForm()` in `lib/submit.ts`**.

Right now it validates the input on the client, stores the submission in the browser's `localStorage` (key `voliday:submissions`), logs it to the console and shows a success state with a reference number. To connect a real backend, replace the body of `submitForm`. The file includes examples for Formspree-style services and a Next.js route handler.

Form fields are declared as data (see `lib/formFields.ts` and the `fields` prop of `<Form>`), so adding a field takes one line. No payment or donation data is collected anywhere.

---

## Analytics

The site uses Vercel Web Analytics (`<Analytics />` in `app/layout.tsx`). It is cookieless and only records data on the deployed site, not during local development. To see visitor data, open the project in Vercel, go to **Analytics** and click **Enable**.

## Deploy to Vercel

1. Push this repository to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New → Project** and import the repository. The framework preset (Next.js) is detected automatically; no settings or environment variables are needed.
3. Click **Deploy**.
4. Once you have a domain, set `url` in `content/site.ts`. It is used for canonical URLs, the sitemap, Open Graph tags and structured data.

Or from the command line: `npx vercel`.

---

## Project structure

```
app/                 Routes (App Router). One folder per page.
  programmes/[slug]/ Programme detail template + per-programme OG image
  communities/[slug]/Community detail template
  sdgs/[number]/     SDG explorer detail
  journal/[slug]/    Journal article
  sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
components/          Reusable UI
  ui.tsx             Section, headings, SDG tile/tag, badges, stat block, progress bar, FAQ…
  cards.tsx          Programme and community cards
  Timeline.tsx       Itinerary and roadmap timeline
  charts.tsx         Cost breakdown donut + bar chart
  Form.tsx           Data-driven accessible form with validation and success state
  ProgrammeFinder.tsx URL-based filters
  TripQuiz.tsx       Five-question trip planner
  AseanMap.tsx       Static SVG map (server) + MapMarkers.tsx (interactive layer)
  Artwork.tsx        Image or illustrated placeholder, driven by content/images.ts
content/             All editable content and types
lib/                 Content helpers, form submission, validation, OG image template
scripts/             Map generator (dev-time only)
```

## Dependencies

Runtime: `next`, `react` and `react-dom` only.

Dev-only:
- `typescript`, `@types/*`, `tailwindcss` and `@tailwindcss/postcss`: the required stack.
- `world-atlas`, `topojson-client` and `d3-geo`: used **only** by `scripts/generate-map.mjs` to turn public-domain Natural Earth data into a static SVG map (`content/generated/asean-map.ts`). None of them ship to the browser. This avoids a map library, tile server and third-party requests, which helps performance and privacy.

Fonts (Fraunces and Inter) are self-hosted at build time via `next/font`.

## Accessibility and performance

- Semantic HTML, skip link, one `<h1>` per page, visible focus styles and labelled landmarks.
- Forms: labels, required markers, inline errors linked with `aria-describedby`, and an error summary that receives focus.
- Colour palette checked for WCAG AA. SDG tiles use dark or light text per colour for contrast.
- Scroll animations are progressive (content is visible without JavaScript) and are disabled under `prefers-reduced-motion`.
- Lighthouse (mobile emulation, local production build): Performance 93–97, Accessibility 100, Best Practices 100, SEO 100 on the pages tested.

## Adding a language

UI strings live in `content/site.ts` under `strings.en`, read through `t(key)`. To add Mandarin or Bahasa:

1. Add `strings.zh` / `strings.ms` and widen the `Locale` type.
2. Add locale variants of the long-form content (e.g. `content/zh/programmes.ts`) exporting the same types.
3. Move routes under `app/[locale]/…`, choosing the dictionary and content from the `locale` param, and add `alternates.languages` to metadata.

## Before launch: checklist

- [ ] Replace all sample communities, programmes, prices and impact figures with real, verified content, and remove the sample notices in `content/site.ts` and the `SampleBadge` usages.
- [ ] Replace placeholders marked `[Placeholder: …]` (legal structure, safeguarding policy link, insurance, team).
- [ ] Real Privacy Policy and Terms reviewed by a qualified adviser.
- [ ] Connect `lib/submit.ts` to a form service or backend.
- [ ] Set the production domain and contact email in `content/site.ts`.
- [ ] Replace stock photos with your own (with consent) via `content/images.ts`.
- [ ] Confirm permission to use the official SDG icons on a fee-charging site (or switch to custom tiles).
- [ ] Refresh `content/sdgProgress.ts` when ESCAP publishes a new progress report.
