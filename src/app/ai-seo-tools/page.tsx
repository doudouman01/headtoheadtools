import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("ai-seo-tools")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — AI Writing, SEO Analytics & Content Optimization`,
  description: sector.description,
  alternates: getAlternates("/ai-seo-tools"),
};

const articles = [
  {
    slug: "semrush-vs-ahrefs",
    title: "Semrush vs Ahrefs (2026): Which SEO Tool Is Worth It?",
    excerpt:
      "Compare keyword research, backlink analysis, site audits, and pricing to find the best SEO tool for your digital marketing needs.",
    type: "comparison" as const,
  },
];

export default function AiSeoToolsPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
