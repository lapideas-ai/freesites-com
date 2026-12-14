import type { MetadataRoute } from "next";
import { trades } from "@/lib/trades";

const BASE_URL = "https://freesites.com";

// /funding is a 302 back to the homepage, so it is not listed. Every trade
// with a real /trades/[slug] page is listed. "other" is a catch-all prompt,
// not a trade page to index.
const SITEMAP_UPDATED = new Date("2026-12-14");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/contractors`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/trades`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/pro`, lastModified: SITEMAP_UPDATED, changeFrequency: "monthly", priority: 0.7 },
  ];

  const tradeRoutes: MetadataRoute.Sitemap = trades
    .filter((t) => t.slug !== "other")
    .map((t) => ({
      url: `${BASE_URL}/trades/${t.slug}`,
      lastModified: SITEMAP_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    }));

  return [...staticRoutes, ...tradeRoutes];
}
