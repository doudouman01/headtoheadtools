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
  {
    slug: "doxy-me-vs-simplepractice",
    title: "Doxy.me vs SimplePractice (2026): Telehealth Platforms Compared",
    excerpt:
      "Doxy.me's free video platform vs SimplePractice's all-in-one EHR — HIPAA compliance, pricing, and features compared.",
    type: "comparison" as const,
  },
  {
    slug: "jane-vs-therapynotes",
    title: "Jane App vs TherapyNotes (2026): Best for Health Practitioners?",
    excerpt:
      "Jane's multi-discipline approach vs TherapyNotes' mental health focus — scheduling, billing, and charting compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-telehealth-software",
    title: "7 Best Telehealth Software in 2026 (Tested & Ranked)",
    excerpt:
      "Compare the best telehealth and practice management software. SimplePractice, TherapyNotes, Doxy.me and 4 more ranked for therapists.",
    type: "best-of" as const,
  },
];

export default function TelehealthPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
