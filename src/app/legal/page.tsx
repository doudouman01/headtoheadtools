import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("legal")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Practice Management, Billing & Case Tracking`,
  description: sector.description,
  alternates: getAlternates("/legal"),
};

const articles = [
  {
    slug: "clio-vs-practicepanther",
    title: "Clio vs PracticePanther (2026): Legal Software Compared",
    excerpt:
      "Compare case management, billing, integrations, and client portals to find the best practice management software for your law firm.",
    type: "comparison" as const,
  },
];

export default function LegalPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
