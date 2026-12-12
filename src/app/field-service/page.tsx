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
  {
    slug: "servicetitan-vs-housecall-pro",
    title: "ServiceTitan vs Housecall Pro (2026): Field Service Software Compared",
    excerpt:
      "ServiceTitan's enterprise features vs Housecall Pro's simplicity — dispatching, pricing, and growth tools compared.",
    type: "comparison" as const,
  },
  {
    slug: "fieldedge-vs-jobber",
    title: "FieldEdge vs Jobber (2026): Best Software for Contractors?",
    excerpt:
      "FieldEdge's QuickBooks integration vs Jobber's ease of use — scheduling, invoicing, and pricing compared for contractors.",
    type: "comparison" as const,
  },
  {
    slug: "best-field-service-software",
    title: "7 Best Field Service Software (2026): Scheduling & Dispatch Tools",
    excerpt:
      "Compare the top field service management tools. We ranked Jobber, Housecall Pro, ServiceTitan, FieldEdge, ServiceM8, Kickserv and mHelpDesk for 2026.",
    type: "best-of" as const,
  },
];

export default function FieldServicePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
