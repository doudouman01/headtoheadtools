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
  {
    slug: "adobe-xd-vs-figma",
    title: "Adobe XD vs Figma (2026): Best UI/UX Design Tool?",
    excerpt:
      "Adobe XD's Creative Cloud integration vs Figma's browser-based collaboration — prototyping, pricing, and features compared.",
    type: "comparison" as const,
  },
  {
    slug: "sketch-vs-figma",
    title: "Sketch vs Figma (2026): Mac Design Tool Showdown",
    excerpt:
      "Sketch's native Mac experience vs Figma's cross-platform collaboration — plugins, pricing, and design systems compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-design-tools",
    title: "Best Design Tools (2026): Top 7 Platforms Ranked",
    excerpt:
      "Compare the 7 best design tools in 2026 — Figma, Canva, Adobe XD, and more — ranked on UI/UX capabilities, collaboration, and pricing.",
    type: "best-of" as const,
  },
];

export default function DesignToolsPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
