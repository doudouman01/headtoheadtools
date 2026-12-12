import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("automation")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — No-Code Automation, Integrations & RPA`,
  description: sector.description,
  alternates: getAlternates("/automation"),
};

const articles = [
  {
    slug: "zapier-vs-make",
    title: "Zapier vs Make (2026): Best Workflow Automation Tool?",
    excerpt:
      "Compare integrations, pricing, complexity, and automation power to find the right tool for your workflows.",
    type: "comparison" as const,
  },
];

export default function AutomationPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
