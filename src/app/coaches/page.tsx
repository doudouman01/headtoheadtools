import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("coaches")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM & Practice Management`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/coaches" },
};

const articles = [
  {
    slug: "honeybook-vs-dubsado",
    title: "HoneyBook vs Dubsado (2026): Best CRM for Coaches & Therapists",
    excerpt:
      "The two most popular client management platforms compared on pricing, ease of use, automations, and which fits coaches and therapists best.",
    type: "comparison" as const,
  },
];

export default function CoachesPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
