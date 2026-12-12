import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("dentists")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Practice Management & Scheduling`,
  description: sector.description,
  alternates: getAlternates("/dentists"),
};

const articles = [
  {
    slug: "dentrix-vs-open-dental",
    title: "Dentrix vs Open Dental (2026): Best Practice Management for Dentists",
    excerpt: "The two most used dental software platforms compared on features, pricing, cloud vs server, and which fits your practice.",
    type: "comparison" as const,
  },
  {
    slug: "carestack-vs-curve-dental",
    title: "CareStack vs Curve Dental (2026): Cloud Dental Software Compared",
    excerpt: "Two cloud-native dental practice management systems compared on pricing, features, multi-location support, and ease of use.",
    type: "comparison" as const,
  },
  {
    slug: "eaglesoft-vs-dentrix",
    title: "Eaglesoft vs Dentrix (2026): Traditional Dental Software Showdown",
    excerpt: "The two legacy dental software giants compared — features, imaging, pricing, and which fits solo vs multi-location practices.",
    type: "comparison" as const,
  },
  {
    slug: "best-dental-software",
    title: "Best Dental Software (2026): Top 7 Practice Management Tools Ranked",
    excerpt:
      "Compare the 7 best dental practice management software in 2026 — Dentrix, Open Dental, and more — ranked on features, pricing, and ease.",
    type: "best-of" as const,
  },
];

export default function DentistsPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
