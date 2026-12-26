import type { MetadataRoute } from "next";
import { sectors } from "@/lib/sectors";
import { sectorArticles } from "@/lib/articles";
import { getAllResourceSectors } from "@/lib/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.headtoheadtools.com";
  const now = new Date().toISOString();
  const locales = ["", "/fr", "/es", "/pt", "/de"];

  // Static pages (homepage + about + disclosure per locale)
  const staticPages: MetadataRoute.Sitemap = locales.flatMap((prefix) => [
    { url: `${base}${prefix || "/"}`, lastModified: now, changeFrequency: "weekly" as const, priority: prefix ? 0.9 : 1 },
    { url: `${base}${prefix}/about`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${base}${prefix}/disclosure`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 },
  ]);

  // Sector hub pages (33 sectors × 4 locales)
  const sectorPages: MetadataRoute.Sitemap = locales.flatMap((prefix) =>
    sectors.map((sector) => ({
      url: `${base}${prefix}/${sector.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: prefix ? 0.8 : 0.9,
    }))
  );

  // Article pages (59 articles × 4 locales) — dynamic from articles registry
  const articlePages: MetadataRoute.Sitemap = locales.flatMap((prefix) =>
    Object.entries(sectorArticles).flatMap(([sectorSlug, articles]) =>
      articles.map((article) => ({
        url: `${base}${prefix}/${sectorSlug}/${article.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: prefix ? 0.7 : 0.8,
      }))
    )
  );

  // Resource pages (index + sector pages × 5 locales)
  const resSectors = getAllResourceSectors();
  const resourcePages: MetadataRoute.Sitemap = locales.flatMap((prefix) => [
    { url: `${base}${prefix}/resources`, lastModified: now, changeFrequency: "weekly" as const, priority: prefix ? 0.7 : 0.8 },
    ...resSectors.map((rs) => ({
      url: `${base}${prefix}/resources/${rs.sector}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: prefix ? 0.6 : 0.7,
    })),
  ]);

  return [...staticPages, ...sectorPages, ...articlePages, ...resourcePages];
}
