import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("ecommerce")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Email Marketing & Conversion`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/ecommerce" },
};

const articles = [
  {
    slug: "klaviyo-vs-omnisend",
    title: "Klaviyo vs Omnisend (2026): Best Email Marketing for E-commerce",
    excerpt: "Two top e-commerce email platforms compared on automation, pricing, Shopify integration, and which fits your store size.",
    type: "comparison" as const,
  },
];

export default function EcommercePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
