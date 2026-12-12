import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("coaches")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM & Practice Management`,
  description: sector.description,
  alternates: getAlternates("/coaches"),
};

const articles = [
  {
    slug: "honeybook-vs-dubsado",
    title: "HoneyBook vs Dubsado (2026): Best CRM for Coaches & Therapists",
    excerpt:
      "The two most popular client management platforms compared on pricing, ease of use, automations, and which fits coaches and therapists best.",
    type: "comparison" as const,
  },
  {
    slug: "simplepractice-vs-practice-better",
    title: "SimplePractice vs Practice Better (2026): Which EHR Platform Wins?",
    excerpt:
      "Insurance-first EHR vs wellness practice platform — compare pricing, AI charting, telehealth, and group practice costs.",
    type: "comparison" as const,
  },
  {
    slug: "paperbell-vs-coachaccountable",
    title: "Paperbell vs CoachAccountable (2026): Coaching Platforms Compared",
    excerpt:
      "Package selling vs accountability tracking — compare pricing, features, and which coaching platform fits your practice.",
    type: "comparison" as const,
  },
  {
    slug: "best-coaching-software",
    title: "Best Coaching Software (2026): Top 7 Platforms Ranked",
    excerpt:
      "Compare the 7 best coaching software platforms in 2026 — HoneyBook, Practice Better, and more — for scheduling, billing, and clients.",
    type: "best-of" as const,
  },
];

export default function CoachesPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
