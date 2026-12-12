import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("video-podcast")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — Recording, Editing & AI Video Production`,
  description: sector.description,
  alternates: getAlternates("/video-podcast"),
};

const articles = [
  {
    slug: "descript-vs-riverside",
    title: "Descript vs Riverside (2026): Best Tool for Podcasters?",
    excerpt:
      "Compare recording quality, text-based editing, AI features, and pricing for podcasters and video creators.",
    type: "comparison" as const,
  },
];

export default function VideoPodcastPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
