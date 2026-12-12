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
  {
    slug: "n8n-vs-zapier",
    title: "n8n vs Zapier (2026): Open-Source vs No-Code Automation",
    excerpt:
      "n8n's self-hosted flexibility vs Zapier's ease of use — integrations, pricing, and workflow complexity compared.",
    type: "comparison" as const,
  },
  {
    slug: "power-automate-vs-zapier",
    title: "Power Automate vs Zapier (2026): Enterprise vs Simplicity",
    excerpt:
      "Microsoft's enterprise automation vs Zapier's universal connector — pricing, integrations, and ease of use compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-automation-tools",
    title: "Best Automation Tools (2026): Top 7 Platforms Ranked",
    excerpt:
      "Compare the 7 best workflow automation tools in 2026 — Zapier, Make, n8n, and more — ranked on integrations, pricing, and ease of use.",
    type: "best-of" as const,
  },
];

export default function AutomationPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
