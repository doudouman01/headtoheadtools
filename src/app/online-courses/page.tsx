import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("online-courses")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Course Creation, LMS & Membership Sites`,
  description: sector.description,
  alternates: getAlternates("/online-courses"),
};

const articles = [
  {
    slug: "teachable-vs-thinkific",
    title: "Teachable vs Thinkific (2026): Best Online Course Platform?",
    excerpt:
      "Compare course builders, pricing, payment processing, and community features to choose the right platform for your online courses.",
    type: "comparison" as const,
  },
];

export default function OnlineCoursesPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
