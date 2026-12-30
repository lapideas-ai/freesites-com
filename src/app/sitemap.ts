import type { MetadataRoute } from "next";
import { trades } from "@/lib/trades";

const BASE_URL = "https://freesites.com";

const SITEMAP_UPDATED = new Date("2026-12-23");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/submit`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/free-resources`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/free-guide`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/free-investing-resources`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/free-dividend-income-calculator`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/start-a-main-street-services-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-cleaning-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-food-truck-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-coffee-shop-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-clothing-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-daycare-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-hair-salon-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-trucking-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-construction-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-landscaping-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-pet-sitting-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-car-detailing-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-house-painting-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-notary-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-tutoring-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-photography-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-professional-organizing-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-a-gift-basket-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/start-an-ai-publishing-business`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/trades`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/cluetips`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/contractors`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/privacy`, lastModified: SITEMAP_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/terms`, lastModified: SITEMAP_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/affiliate-disclosure`, lastModified: SITEMAP_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/llms.txt`, lastModified: SITEMAP_UPDATED, changeFrequency: "weekly", priority: 0.4 },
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
