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
  {
    slug: "streamyard-vs-riverside",
    title: "StreamYard vs Riverside (2026): Best for Live & Recorded Shows?",
    excerpt:
      "StreamYard's live streaming focus vs Riverside's studio-quality recording — features, pricing, and use cases compared.",
    type: "comparison" as const,
  },
  {
    slug: "squadcast-vs-riverside",
    title: "SquadCast vs Riverside (2026): Remote Recording Compared",
    excerpt:
      "SquadCast's Descript integration vs Riverside's all-in-one studio — audio quality, pricing, and editing tools compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-podcast-tools",
    title: "7 Best Podcast Tools in 2026 (Tested & Ranked)",
    excerpt:
      "Compare the best podcast recording and editing tools. Riverside, Descript, StreamYard, SquadCast, Zencastr, Alitu, and Podcastle ranked.",
    type: "best-of" as const,
  },
];

export default function VideoPodcastPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
