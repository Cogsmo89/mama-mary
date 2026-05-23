# Content Editing Guide

All website content lives in plain JSON files under `/content`. This guide describes the schema for each file. To edit:

1. Open the relevant file in `/content`.
2. Make your changes (preserve valid JSON — commas, brackets, quotes).
3. Save. If running `npm run dev`, the site auto-refreshes. For production, run `npm run build` again.

---

## `devotions.json`

An array of major Marian devotions. Each entry feeds the Devotions page and a detail page at `/devotions/[slug]`.

```jsonc
{
  "slug": "holy-rosary",                       // URL-safe; must be unique
  "title": "The Holy Rosary",                  // H1 on detail page
  "subtitle": "The Psalter of Mary",           // Eyebrow text
  "teaser": "A meditative prayer of 150...",   // Card description (1–2 sentences)
  "history": "The Rosary in its present form...",  // 1–3 paragraphs
  "howToPray": [                               // Ordered list of steps
    "Make the Sign of the Cross...",
    "Pray one Our Father..."
  ],
  "promises": [                                // Bulleted list
    "Whoever prays the Rosary devoutly..."
  ],
  "relatedSaints": ["St. Dominic", "St. Padre Pio"],
  "feast": "October 7 — Our Lady of the Rosary",
  "fullPrayer": "Hail, holy Queen, Mother..." // Optional concluding prayer
}
```

After adding a new devotion, register a hero image for it in `lib/constants/images.ts` under `DEVOTION_IMAGES[slug]`.

---

## `apparitions.json`

An array of approved Marian apparitions. Each entry feeds the Apparitions grid and a detail page at `/apparitions/[slug]`.

```jsonc
{
  "slug": "guadalupe",
  "title": "Our Lady of Guadalupe",
  "location": "Tepeyac Hill, Mexico City, Mexico",
  "country": "Mexico",                  // Used in card eyebrow
  "continent": "Americas",              // One of: "Europe" | "Americas" | "Asia" | "Africa" | "Oceania"
  "year": "December 9–12, 1531",        // Free text
  "visionaries": ["St. Juan Diego..."],
  "approval": "Approved. Pope Benedict XIV declared...",
  "story": "Ten years after the Spanish conquest...",
  "messages": [
    "'Am I not here, I who am your Mother?'"
  ],
  "pilgrimage": "Basilica of Our Lady of Guadalupe, Mexico City...",
  "feast": "December 12"
}
```

The `continent` field powers the filter buttons on `/apparitions`. Use one of the five exact strings.

---

## `miracles.json`

```jsonc
{
  "slug": "tilma-of-guadalupe",
  "title": "The Tilma of Guadalupe",
  "date": "December 12, 1531 — present",
  "location": "Basilica of Our Lady of Guadalupe, Mexico City",
  "witnesses": "St. Juan Diego, Bishop Juan de Zumárraga...",
  "story": "When St. Juan Diego unfolded his tilma...",   // Full narrative
  "verification": "St. John Paul II called it acheiropoieton..."
}
```

If you add a miracle whose slug matches an apparition slug, you can reuse the apparition image by adding `MIRACLE_IMAGES[slug] = APPARITION_IMAGES[slug]` in `lib/constants/images.ts`.

---

## `prayers.json`

```jsonc
{
  "slug": "hail-mary",
  "title": "Hail Mary",
  "latin": "Ave Maria",                   // Optional Latin title
  "occasion": ["Daily", "Rosary"],         // Tags for filter dropdown
  "text": "Hail Mary, full of grace...",   // Use \n for line breaks
  "note": "The first half is woven from..." // Optional historical note
}
```

The `occasion` array drives the filter dropdown on `/prayers`. Reusing existing tags keeps the dropdown tidy.

---

## `filipino.json`

A single object (not an array) with three keys:

```jsonc
{
  "intro": "Filipinos call her Mama Mary...",  // Hero description
  "shrines": [
    {
      "slug": "manaoag",
      "title": "Our Lady of Manaoag",
      "location": "Pangasinan, Luzon",
      "year": "Image enshrined 1610",
      "story": "The image of Apo Baket...",
      "feast": "Third Wednesday of October"
    }
  ],
  "traditions": [
    { "name": "Flores de Mayo", "description": "The 'Flowers of May'..." }
  ]
}
```

Add new shrine images to `FILIPINO_IMAGES` in `lib/constants/images.ts`.

---

## `daily-prayers.json`

An array of short prayers. The home page and `<DailyPrayer>` section pick one deterministically using day-of-year, so add as many as you like (a longer rotation = fresher feel).

```jsonc
{ "title": "Prayer of Trust", "text": "Mary, my Mother, I place all..." }
```

---

## `quotes.json`

An array of saints' quotes about Mary. Same day-of-year rotation as daily prayers.

```jsonc
{ "text": "We never give more honour to Jesus...", "author": "St. Louis-Marie de Montfort" }
```

---

## Image Constants — `lib/constants/images.ts`

When you add a new devotion, apparition, miracle, or Filipino shrine, also register its image here:

```ts
export const APPARITION_IMAGES: Record<string, ImageRef> = {
  "your-new-slug": {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/.../image.jpg/640px-image.jpg",
    alt: "Description of the image",
    attribution: "Photographer name, license, via Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:image.jpg",
  },
};
```

**Always prefer**:
- Public-domain or Creative Commons sources (Wikimedia Commons is ideal)
- The `upload.wikimedia.org` direct image URL (not the page URL)
- Descriptive alt text — pretend you're explaining the image to a blind pilgrim

If you need to whitelist a new image host, add it to `next.config.mjs` under `images.remotePatterns`.

---

## Theological Notes

This site limits itself to Church-approved apparitions and verified miracles. When adding new entries:

- Only include apparitions with formal episcopal or papal approval (the existing list is exhaustive of universally recognized cases at the time of this writing).
- For miracles, prefer those with documented Church or medical-bureau verification (e.g., the 70 Lourdes cures, the Fátima sun miracle, the Tilma).
- Cite real saints, real dates, real Vatican declarations.

> *"Do whatever He tells you."* — John 2:5
