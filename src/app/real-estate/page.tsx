import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("real-estate")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM, Lead Gen & AI Tools`,
  description: sector.description,
  alternates: getAlternates("/real-estate"),
};

const articles = [
  {
    slug: "follow-up-boss-vs-kvcore",
    title: "Follow Up Boss vs kvCORE (2026): Best CRM for Real Estate Agents",
    excerpt:
      "Two of the most popular real estate CRMs compared on lead management, automation, IDX websites, pricing, and which fits your business model.",
    type: "comparison" as const,
  },
  {
    slug: "liondesk-vs-wise-agent",
    title: "LionDesk vs Wise Agent (2026): Real Estate CRM Comparison",
    excerpt:
      "AI lead follow-up vs simplicity and transaction management — which affordable real estate CRM is right for your business?",
    type: "comparison" as const,
  },
  {
    slug: "chime-vs-sierra-interactive",
    title: "Chime vs Sierra Interactive (2026): Premium Lead Gen Platforms",
    excerpt:
      "AI-powered PPC vs best-in-class IDX and SEO — compare two premium real estate platforms for teams and brokerages.",
    type: "comparison" as const,
  },
  {
    slug: "best-real-estate-crm",
    title: "7 Best Real Estate CRM Software in 2026 (Ranked)",
    excerpt:
      "Compare the best real estate CRMs for agents and teams. Follow Up Boss, kvCORE, LionDesk, and more ranked on leads, automation, and pricing.",
    type: "best-of" as const,
  },
];

export default function RealEstatePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
