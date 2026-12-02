import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("salons")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Booking & Scheduling`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/salons" },
};

const articles = [
  {
    slug: "vagaro-vs-fresha",
    title: "Vagaro vs Fresha (2026): Best Booking Software for Salons",
    excerpt:
      "The two most popular salon booking platforms compared on pricing, features, payment processing, and which is best for your salon.",
    type: "comparison" as const,
  },
];

export default function SalonsPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
