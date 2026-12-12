import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("ecommerce")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Email Marketing & Conversion`,
  description: sector.description,
  alternates: getAlternates("/ecommerce"),
};

const articles = [
  {
    slug: "klaviyo-vs-omnisend",
    title: "Klaviyo vs Omnisend (2026): Best Email Marketing for E-commerce",
    excerpt: "Two top e-commerce email platforms compared on automation, pricing, Shopify integration, and which fits your store size.",
    type: "comparison" as const,
  },
  {
    slug: "klaviyo-vs-mailchimp",
    title: "Klaviyo vs Mailchimp (2026): E-commerce Email Marketing Compared",
    excerpt: "E-commerce specialist vs all-purpose email giant — compare pricing, automation, segmentation, and Shopify integration.",
    type: "comparison" as const,
  },
  {
    slug: "yotpo-vs-judgeme",
    title: "Yotpo vs Judge.me (2026): Product Review Platforms Compared",
    excerpt: "Enterprise review suite vs affordable Shopify-native reviews — compare pricing, features, SEO benefits, and UGC tools.",
    type: "comparison" as const,
  },
  {
    slug: "best-ecommerce-tools",
    title: "Best Ecommerce Marketing Tools (2026): Top 7 Platforms Ranked",
    excerpt:
      "Compare the 7 best ecommerce marketing tools in 2026 — Klaviyo, Omnisend, Yotpo, and more — ranked on email, reviews, and ROI.",
    type: "best-of" as const,
  },
];

export default function EcommercePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
