import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("photographers")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM, Galleries & Booking`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/photographers" },
};

const articles = [
  {
    slug: "pic-time-vs-shootproof",
    title: "Pic-Time vs ShootProof (2026): Best Gallery Platform for Photographers",
    excerpt: "Two leading photo gallery platforms compared on client experience, print sales, pricing, and which fits your photography business.",
    type: "comparison" as const,
  },
  {
    slug: "pixieset-vs-pic-time",
    title: "Pixieset vs Pic-Time (2026): Best Client Gallery for Photographers",
    excerpt: "All-in-one platform vs design-first gallery — compared on features, pricing, print sales, and which showcases your work better.",
    type: "comparison" as const,
  },
  {
    slug: "honeybook-vs-studio-ninja",
    title: "HoneyBook vs Studio Ninja (2026): Best CRM for Photographers",
    excerpt: "The generalist powerhouse vs the photography-built CRM — compared on workflows, pricing, contracts, and time savings.",
    type: "comparison" as const,
  },
  {
    slug: "shootproof-vs-pixieset",
    title: "ShootProof vs Pixieset (2026): Best Online Gallery for Photographers",
    excerpt: "Two gallery veterans compared on proofing, print sales, commission structure, and which delivers more revenue per client.",
    type: "comparison" as const,
  },
  {
    slug: "smugmug-vs-shootproof",
    title: "SmugMug vs ShootProof (2026): Best Photo Platform for Sales & Storage",
    excerpt: "Unlimited storage with portfolio site vs focused proofing with business tools — which platform earns you more?",
    type: "comparison" as const,
  },
];

export default function PhotographersPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
