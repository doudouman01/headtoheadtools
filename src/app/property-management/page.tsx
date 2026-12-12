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
  {
    slug: "rentmanager-vs-buildium",
    title: "Rent Manager vs Buildium (2026): Property Software Compared",
    excerpt:
      "Rent Manager's customization vs Buildium's simplicity — accounting, maintenance tracking, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "propertyware-vs-appfolio",
    title: "Propertyware vs AppFolio (2026): Best for Single-Family Rentals?",
    excerpt:
      "Propertyware's single-family focus vs AppFolio's versatility — pricing, portals, and management tools compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-property-management",
    title: "7 Best Property Management Software in 2026 (Ranked)",
    excerpt:
      "Compare top property management software for landlords and managers. Buildium, AppFolio, Rent Manager and 4 more ranked on features and price.",
    type: "best-of" as const,
  },
];

export default function PropertyManagementPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
