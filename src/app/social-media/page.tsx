import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("social-media")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — Scheduling, Analytics & Social Publishing`,
  description: sector.description,
  alternates: getAlternates("/social-media"),
};

const articles = [
  {
    slug: "buffer-vs-hootsuite",
    title: "Buffer vs Hootsuite (2026): Which Social Media Tool Wins?",
    excerpt:
      "Compare scheduling, analytics, pricing, and team features to find the best social media management platform.",
    type: "comparison" as const,
  },
  {
    slug: "sprout-social-vs-hootsuite",
    title: "Sprout Social vs Hootsuite (2026): Enterprise Social Media Compared",
    excerpt:
      "Sprout Social's analytics depth vs Hootsuite's integration breadth — publishing, reporting, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "later-vs-buffer",
    title: "Later vs Buffer (2026): Best for Visual Content Scheduling?",
    excerpt:
      "Later's visual-first approach vs Buffer's multi-platform simplicity — Instagram features, pricing, and analytics compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-social-media-tools",
    title: "7 Best Social Media Management Tools in 2026 (Ranked)",
    excerpt:
      "Compare top social media management tools. Hootsuite, Buffer, Sprout Social, Later, SocialBee, Loomly, and Publer ranked for scheduling.",
    type: "best-of" as const,
  },
];

export default function SocialMediaPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
