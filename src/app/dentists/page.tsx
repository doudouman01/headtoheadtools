import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("dentists")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Practice Management & Scheduling`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/dentists" },
};

const articles = [
  {
    slug: "dentrix-vs-open-dental",
    title: "Dentrix vs Open Dental (2026): Best Practice Management for Dentists",
    excerpt: "The two most used dental software platforms compared on features, pricing, cloud vs server, and which fits your practice.",
    type: "comparison" as const,
  },
];

export default function DentistsPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
