import type { MetadataRoute } from "next";
import { sectors } from "@/lib/sectors";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://headtoheadtools.com";
  const now = new Date().toISOString();

  const staticPages = [
    { url: base, lastModified: now, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${base}/disclosure`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 },
  ];

  const sectorPages = sectors.map((sector) => ({
    url: `${base}/${sector.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...sectorPages];
}
