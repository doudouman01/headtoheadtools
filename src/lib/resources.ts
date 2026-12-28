export interface ResourceTool {
  name: string;
  url: string;
  affiliate: boolean;
  status: "active" | "coming-soon";
  description: Record<string, string>;
  category?: string;
}

export interface ResourceBook {
  title: Record<string, string>;
  asin: string;
  asinPaperback?: string;
  asinByLocale?: Record<string, { kindle: string; paperback?: string }>;
  status: "active" | "coming-soon";
  coverImage?: string | Record<string, string>;
  format?: string;
  availableLocales?: string[];
}

export interface ResourceLeadMagnet {
  title: Record<string, string>;
  status: "active" | "coming-soon";
  availableLocales?: string[];
  brevoFormId?: string;
  downloadUrl?: string | Record<string, string>;
  guideName?: Record<string, string>;
}

export interface ResourceVideo {
  title: Record<string, string>;
  youtubeId: string;
  status: "active" | "coming-soon";
}

export interface ResourceSector {
  sector: string;
  icon: string;
  names: Record<string, string>;
  taglines: Record<string, string>;
  tools: ResourceTool[];
  books: ResourceBook[];
  leadMagnet: ResourceLeadMagnet;
  videos: ResourceVideo[];
  relatedArticles: string[];
}

import { resourceSectors } from "@/data/resources";

export function getResourceSector(slug: string): ResourceSector | undefined {
  return resourceSectors.find((s) => s.sector === slug);
}

export function getAllResourceSectors(): ResourceSector[] {
  return resourceSectors;
}
