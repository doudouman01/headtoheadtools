import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("photographers")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM, Galleries & Booking`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/photographers" },
};

const articles = [
  {
    slug: "pic-time-vs-shootproof",
    title: "Pic-Time vs ShootProof (2026): Best Gallery Platform for Photographers",
    excerpt: "Two leading photo gallery platforms compared on client experience, print sales, pricing, and which fits your photography business.",
    type: "comparison" as const,
  },
];

export default function PhotographersPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
