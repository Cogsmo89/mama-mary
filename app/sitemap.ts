import type { MetadataRoute } from "next";
import { devotions, apparitions } from "@/lib/utils/content";

const BASE = "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/devotions",
    "/apparitions",
    "/miracles",
    "/prayers",
    "/rosary",
    "/filipino-devotion",
    "/about",
  ];

  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${BASE}${p}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.8,
  }));

  for (const d of devotions) {
    entries.push({
      url: `${BASE}/devotions/${d.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  for (const a of apparitions) {
    entries.push({
      url: `${BASE}/apparitions/${a.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  return entries;
}
