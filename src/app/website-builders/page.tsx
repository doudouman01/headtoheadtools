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
];

export default function WebsiteBuildersPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
