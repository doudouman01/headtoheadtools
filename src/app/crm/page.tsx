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
  {
    slug: "salesforce-vs-hubspot",
    title: "Salesforce vs HubSpot (2026): Which CRM Is Right for You?",
    excerpt:
      "Salesforce's enterprise power vs HubSpot's ease of use — pricing, automation, reporting, and scalability compared.",
    type: "comparison" as const,
  },
  {
    slug: "zoho-crm-vs-pipedrive",
    title: "Zoho CRM vs Pipedrive (2026): Best CRM for Small Business?",
    excerpt:
      "Zoho's all-in-one ecosystem vs Pipedrive's sales focus — pricing, features, and ease of use compared for SMBs.",
    type: "comparison" as const,
  },
  {
    slug: "best-crm-software",
    title: "Best CRM Software (2026): Top 7 Platforms Ranked",
    excerpt:
      "Compare the 7 best CRM platforms in 2026 — HubSpot, Salesforce, Pipedrive, and more — ranked on features, pricing, and ease of use.",
    type: "best-of" as const,
  },
];

export default function CrmPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
