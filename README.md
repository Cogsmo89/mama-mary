# Mama Mary — A Marian Devotional

A reverent Catholic devotional website honoring the Blessed Virgin Mary. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

> *"Behold your Mother."* — John 19:27

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open in your browser
# http://localhost:3000
```

## Production

```bash
npm run build
npm run start
```

## What's Inside

| Route | Page |
| --- | --- |
| `/` | Home — hero, daily prayer, featured devotions, quote, miracles preview |
| `/devotions` | Grid of nine major Marian devotions |
| `/devotions/[slug]` | Detail: history, how to pray, promises, related saints, full prayer |
| `/apparitions` | Filterable grid of fourteen approved apparitions |
| `/apparitions/[slug]` | Detail: visionaries, story, messages, Vatican approval, pilgrimage |
| `/miracles` | Documented Marian miracles with Church verification |
| `/prayers` | Searchable library of twelve Marian prayers, filterable by occasion |
| `/rosary` | Interactive guided Rosary (Joyful, Sorrowful, Glorious, Luminous) |
| `/filipino-devotion` | Filipino shrines (Manaoag, Peñafrancia, Antipolo, etc.) and traditions |
| `/about` | Mission, theological grounding (Lumen Gentium §53), disclaimer |

## Project Structure

```
mama-mary/
├── app/                       # Next.js 14 App Router
│   ├── layout.tsx             # Root layout, fonts, metadata
│   ├── page.tsx               # Home
│   ├── globals.css            # Tailwind + base styles
│   ├── not-found.tsx          # 404
│   ├── loading.tsx            # Loading spinner
│   ├── sitemap.ts / robots.ts # SEO
│   ├── devotions/             # Devotions list + [slug]
│   ├── apparitions/           # Apparitions list + [slug]
│   ├── miracles/              # Miracles list
│   ├── prayers/               # Prayers library
│   ├── rosary/                # Interactive Rosary
│   ├── filipino-devotion/     # Filipino devotion section
│   └── about/
├── components/
│   ├── ui/                    # Navbar, Footer, Card, FadeIn, Spinner, etc.
│   ├── sections/              # Hero, DailyPrayer, FeaturedDevotions, etc.
│   └── decorative/            # SVG ornaments (cross, rosary beads, fleur)
├── content/                   # All content as editable JSON
│   ├── devotions.json
│   ├── apparitions.json
│   ├── miracles.json
│   ├── prayers.json
│   ├── filipino.json
│   ├── daily-prayers.json
│   └── quotes.json
├── lib/
│   ├── constants/images.ts    # Wikimedia URLs + attribution
│   └── utils/{cn,content}.ts
└── public/
```

## Adding a New Devotion

1. Open `content/devotions.json` and append a new entry following the existing schema (slug, title, subtitle, teaser, history, howToPray, promises, relatedSaints, feast, fullPrayer).
2. Add an image entry in `lib/constants/images.ts` under `DEVOTION_IMAGES` keyed by your new slug. Use a public-domain Wikimedia Commons URL with proper attribution.
3. The detail page is generated automatically at `/devotions/your-new-slug` via `generateStaticParams`.

## Adding a New Apparition

1. Append a new entry to `content/apparitions.json` (slug, title, location, country, continent, year, visionaries, approval, story, messages, pilgrimage, feast).
2. Add an image to `APPARITION_IMAGES` in `lib/constants/images.ts`.
3. The continent filter on `/apparitions` will pick up the new entry automatically.

## Editing Content

All site content lives as plain JSON in `/content`. See `CONTENT_GUIDE.md` for the field-by-field schema. Restart the dev server (`npm run dev`) after editing JSON to see changes — or in production, simply rebuild.

## Design Tokens

- **Ivory** `#FAF7F2` — main background
- **Marian blue** `#1E3A8A` — primary
- **Gold** `#D4A574` — accent
- **Charcoal** `#2C2C2C` — body text
- **Fonts**: Cormorant Garamond (serif headings), Inter (body)

## Tech Choices

- **Next.js 14 (App Router)** — for static generation of devotion and apparition detail pages
- **Tailwind CSS** — utility styling with a custom Marian palette
- **Framer Motion** — gentle scroll-triggered fade-ins via the `<FadeIn>` wrapper
- **Lucide React** — icon set

## Image Strategy

To keep the repository light, all imagery is hot-linked from Wikimedia Commons. Domains are whitelisted in `next.config.mjs` under `images.remotePatterns`. Each image has alt text and a small attribution caption rendered with the `<Attribution>` component.

## Accessibility

- Skip-to-content link, semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`)
- Visible gold focus rings on all interactive elements
- All images have descriptive alt text
- The Rosary guide uses `aria-live="polite"` so screen readers announce step changes

## License & Attribution

Content authored for this devotional site. Imagery courtesy of Wikimedia Commons (public domain / Creative Commons) — each picture's attribution is displayed inline.

> *"All generations shall call me blessed."* — Luke 1:48
