import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("lms-training")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — Employee Training, Compliance & Learning Platforms`,
  description: sector.description,
  alternates: getAlternates("/lms-training"),
};

const articles = [
  {
    slug: "talentlms-vs-docebo",
    title: "TalentLMS vs Docebo (2026): Best Corporate LMS Compared",
    excerpt:
      "Compare pricing, ease of use, AI features, and scalability to find the right LMS for corporate training.",
    type: "comparison" as const,
  },
  {
    slug: "absorb-vs-talentlms",
    title: "Absorb LMS vs TalentLMS (2026): Corporate Training Compared",
    excerpt:
      "Absorb's enterprise AI vs TalentLMS's simplicity — content creation, compliance tracking, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "litmos-vs-docebo",
    title: "Litmos vs Docebo (2026): Enterprise LMS Showdown",
    excerpt:
      "Litmos's rapid deployment vs Docebo's AI-powered learning — compliance, integrations, and scalability compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-lms-software",
    title: "7 Best LMS Software (2026): Corporate Training Platforms",
    excerpt:
      "Compare the top LMS platforms. We ranked TalentLMS, Docebo, Absorb, Litmos, LearnUpon, Thinkific Plus and 360Learning for corporate training.",
    type: "best-of" as const,
  },
];

export default function LmsTrainingPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
