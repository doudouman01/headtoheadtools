import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("photographers")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM, Galleries & Booking`,
  description: sector.description,
  alternates: getAlternates("/photographers"),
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
  {
    slug: "lightroom-vs-capture-one",
    title: "Lightroom vs Capture One (2026): Best Photo Editing Software",
    excerpt: "The industry standard vs the professional powerhouse — RAW processing, color science, tethering, pricing, and total cost of ownership.",
    type: "comparison" as const,
  },
  {
    slug: "cloudspot-vs-pic-time",
    title: "CloudSpot vs Pic-Time (2026): Best Gallery Platform for Photographers",
    excerpt: "All-in-one CRM gallery vs design-first gallery — client management, presentation, and which makes your life easier.",
    type: "comparison" as const,
  },
  {
    slug: "dubsado-vs-honeybook",
    title: "Dubsado vs HoneyBook (2026): Best CRM for Photographers",
    excerpt: "Deep customization vs polished simplicity — contracts, workflows, pricing, and which fits your booking style.",
    type: "comparison" as const,
  },
  {
    slug: "aftershoot-vs-imagen",
    title: "Aftershoot vs Imagen (2026): Best AI Photo Editing & Culling Software",
    excerpt: "The two AI tools reshaping photography — culling accuracy, editing quality, pricing models, and which saves you more hours.",
    type: "comparison" as const,
  },
  {
    slug: "sprout-studio-vs-honeybook",
    title: "Sprout Studio vs HoneyBook (2026): Best All-in-One for Photographers",
    excerpt: "The photography-native all-in-one vs the creative business powerhouse — which platform truly replaces all your other tools?",
    type: "comparison" as const,
  },
  {
    slug: "pixellu-vs-pic-time",
    title: "Pixellu vs Pic-Time (2026): Best Gallery & Album Design for Photographers",
    excerpt: "Album design powerhouse vs gallery delivery specialist — design tools, client experience, and upsell revenue potential.",
    type: "comparison" as const,
  },
  {
    slug: "pixpa-vs-squarespace",
    title: "Pixpa vs Squarespace (2026): Best Website Builder for Photographers",
    excerpt: "Portfolio galleries, online store, and client proofing — Pixpa's photography focus vs Squarespace's design polish. Pricing and features compared.",
    type: "comparison" as const,
  },
  {
    slug: "pixpa-vs-smugmug",
    title: "Pixpa vs SmugMug (2026): Best Portfolio & Gallery Platform",
    excerpt: "All-in-one website builder vs print-selling gallery — compared on portfolio features, client galleries, e-commerce, and pricing.",
    type: "comparison" as const,
  },
  {
    slug: "pixpa-vs-pixieset",
    title: "Pixpa vs Pixieset (2026): Best All-in-One Photography Platform",
    excerpt: "Website builder with galleries vs gallery platform with websites — which all-in-one solution fits your photography business better?",
    type: "comparison" as const,
  },
  {
    slug: "best-photography-software",
    title: "7 Best Photography Software in 2026 (Tested & Ranked)",
    excerpt:
      "Compare the best photography software for galleries, editing, and client management. Pic-Time, Lightroom, Capture One and more ranked.",
    type: "best-of" as const,
  },
];

export default function PhotographersPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
