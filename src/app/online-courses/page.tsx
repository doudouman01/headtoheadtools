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
  {
    slug: "kajabi-vs-teachable",
    title: "Kajabi vs Teachable (2026): All-in-One vs Course-Focused",
    excerpt:
      "Kajabi's marketing suite vs Teachable's course simplicity — pricing, funnels, community, and monetization compared.",
    type: "comparison" as const,
  },
  {
    slug: "podia-vs-thinkific",
    title: "Podia vs Thinkific (2026): Best Platform for Course Creators?",
    excerpt:
      "Podia's simplicity vs Thinkific's customization — digital downloads, memberships, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-online-course-platforms",
    title: "7 Best Online Course Platforms (2026): Create & Sell Courses",
    excerpt:
      "Compare the top platforms to create and sell online courses. We ranked Teachable, Thinkific, Kajabi, Podia, LearnWorlds, Mighty Networks and Kartra.",
    type: "best-of" as const,
  },
];

export default function OnlineCoursesPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
