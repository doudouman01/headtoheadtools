import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("field-service")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — HVAC, Plumbing, Electrical & Contractor Tools`,
  description: sector.description,
  alternates: getAlternates("/field-service"),
};

const articles = [
  {
    slug: "housecall-pro-vs-jobber",
    title: "Housecall Pro vs Jobber (2026): Best Field Service Software?",
    excerpt:
      "Compare scheduling, dispatching, invoicing, and mobile apps to find the right field service platform for your trade business.",
    type: "comparison" as const,
  },
];

export default function FieldServicePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
