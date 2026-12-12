import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("property-management")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Landlord Tools, Tenant Management & Accounting`,
  description: sector.description,
  alternates: getAlternates("/property-management"),
};

const articles = [
  {
    slug: "buildium-vs-appfolio",
    title: "Buildium vs AppFolio (2026): Property Management Software Compared",
    excerpt:
      "Compare pricing, tenant screening, rent collection, and accounting features for landlords and property managers.",
    type: "comparison" as const,
  },
];

export default function PropertyManagementPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
