import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("website-builders")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Website Creation, CMS & Web Hosting`,
  description: sector.description,
  alternates: getAlternates("/website-builders"),
};

const articles = [
  {
    slug: "webflow-vs-squarespace",
    title: "Webflow vs Squarespace (2026): Website Builder Showdown",
    excerpt:
      "Compare design flexibility, pricing, CMS, e-commerce, and ease of use to find the right website builder for your project.",
    type: "comparison" as const,
  },
  {
    slug: "wix-vs-squarespace",
    title: "Wix vs Squarespace (2026): Which Website Builder Is Better?",
    excerpt:
      "Wix's drag-and-drop freedom vs Squarespace's polished templates — pricing, SEO, e-commerce, and design compared.",
    type: "comparison" as const,
  },
  {
    slug: "wordpress-vs-webflow",
    title: "WordPress vs Webflow (2026): CMS Platforms Compared",
    excerpt:
      "WordPress's plugin ecosystem vs Webflow's visual development — hosting, flexibility, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-website-builders",
    title: "7 Best Website Builders in 2026 (Tested & Ranked)",
    excerpt:
      "Compare the best website builders. Squarespace, Webflow, Wix, WordPress, Framer, Carrd, and Ghost ranked on design, ease of use, and pricing.",
    type: "best-of" as const,
  },
];

export default function WebsiteBuildersPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
