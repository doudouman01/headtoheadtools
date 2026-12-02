import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("real-estate")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM, Lead Gen & AI Tools`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/real-estate" },
};

const articles = [
  {
    slug: "follow-up-boss-vs-kvcore",
    title: "Follow Up Boss vs kvCORE (2026): Best CRM for Real Estate Agents",
    excerpt:
      "Two of the most popular real estate CRMs compared on lead management, automation, IDX websites, pricing, and which fits your business model.",
    type: "comparison" as const,
  },
];

export default function RealEstatePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
