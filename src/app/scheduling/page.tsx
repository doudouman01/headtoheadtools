import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("scheduling")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — Online Booking, Calendars & Client Scheduling`,
  description: sector.description,
  alternates: getAlternates("/scheduling"),
};

const articles = [
  {
    slug: "calendly-vs-acuity",
    title: "Calendly vs Acuity Scheduling (2026): Best Booking Tool?",
    excerpt:
      "Compare booking flows, payments, integrations, and pricing to find the right scheduling tool for your business.",
    type: "comparison" as const,
  },
];

export default function SchedulingPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
