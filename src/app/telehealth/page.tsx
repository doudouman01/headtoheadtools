import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("telehealth")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — Telemedicine, EHR & Mental Health Practice Tools`,
  description: sector.description,
  alternates: getAlternates("/telehealth"),
};

const articles = [
  {
    slug: "simplepractice-vs-therapynotes",
    title: "SimplePractice vs TherapyNotes (2026): Best for Therapists?",
    excerpt:
      "Compare telehealth, EHR, billing, and practice management tools for mental health professionals.",
    type: "comparison" as const,
  },
];

export default function TelehealthPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
