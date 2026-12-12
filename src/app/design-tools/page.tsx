import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("design-tools")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — Graphic Design, UI/UX & Creative Collaboration`,
  description: sector.description,
  alternates: getAlternates("/design-tools"),
};

const articles = [
  {
    slug: "canva-vs-figma",
    title: "Canva vs Figma (2026): Which Design Tool Should You Use?",
    excerpt:
      "Compare templates, collaboration, pricing, and flexibility to find the right design tool for your creative needs.",
    type: "comparison" as const,
  },
];

export default function DesignToolsPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
