import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("telehealth")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Healthcare, Nursing & Telehealth Tools`,
  description: sector.description,
  alternates: getAlternates("/telehealth"),
};

const articles = [
  {
    slug: "medbridge-vs-relias",
    title: "MedBridge vs Relias (2027): Best Nursing Education Platform",
    excerpt:
      "Premium clinical CEUs for individual nurses vs enterprise compliance training for organizations — pricing and features compared.",
    type: "comparison" as const,
  },
  {
    slug: "simplenursing-vs-boardvitals",
    title: "SimpleNursing vs BoardVitals (2027): Best NCLEX Prep",
    excerpt:
      "Visual learning with mnemonics vs intensive question-bank drilling — pricing, content, and exam readiness compared.",
    type: "comparison" as const,
  },
  {
    slug: "epic-vs-cerner",
    title: "Epic vs Cerner/Oracle Health (2027): EMR for Nurses",
    excerpt:
      "The two dominant EMR systems compared from the nursing perspective — documentation, mobile, and AI features.",
    type: "comparison" as const,
  },
  {
    slug: "nurse-scheduling-software-comparison",
    title: "NurseGrid vs ShiftWizard (2027): Nurse Scheduling Software",
    excerpt:
      "Free mobile-first app for nurses vs enterprise workforce management — shift swaps, compliance, and analytics compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-nursing-software-2027",
    title: "Top 10 Best Nursing Software & Apps 2027",
    excerpt:
      "EMR, education, NCLEX prep, scheduling, clinical references, and secure messaging — the essential stack for every nurse.",
    type: "best-of" as const,
  },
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
