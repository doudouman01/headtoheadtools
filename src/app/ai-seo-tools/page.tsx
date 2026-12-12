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
  {
    slug: "moz-vs-semrush",
    title: "Moz vs Semrush (2026): Which SEO Platform Wins?",
    excerpt:
      "Moz's beginner-friendly approach vs Semrush's all-in-one power — keyword research, site audits, and rank tracking compared.",
    type: "comparison" as const,
  },
  {
    slug: "surfer-seo-vs-clearscope",
    title: "Surfer SEO vs Clearscope (2026): Best Content Optimization Tool?",
    excerpt:
      "Surfer SEO's data-driven editor vs Clearscope's simplicity — content scoring, NLP analysis, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-seo-tools",
    title: "Best SEO Tools (2026): Top 7 Platforms Ranked",
    excerpt:
      "Compare the 7 best SEO tools in 2026 — from Semrush to Ubersuggest — ranked on keyword research, backlink analysis, and value.",
    type: "best-of" as const,
  },
];

export default function AiSeoToolsPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
