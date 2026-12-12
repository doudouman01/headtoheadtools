import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("crm")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Sales Pipelines, Lead Management & Automation`,
  description: sector.description,
  alternates: getAlternates("/crm"),
};

const articles = [
  {
    slug: "hubspot-vs-pipedrive",
    title: "HubSpot vs Pipedrive (2026): CRM Comparison for Sales Teams",
    excerpt:
      "Compare free CRM, pipeline management, automation, and marketing tools to find the right CRM for your sales team.",
    type: "comparison" as const,
  },
];

export default function CrmPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
