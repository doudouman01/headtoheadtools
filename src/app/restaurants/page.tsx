import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("restaurants")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — POS, Ordering & Management`,
  description: sector.description,
  alternates: getAlternates("/restaurants"),
};

const articles = [
  {
    slug: "toast-vs-square",
    title: "Toast vs Square for Restaurants (2026): Which POS Is Right for You?",
    excerpt:
      "Two of the most popular restaurant POS systems compared on pricing, features, hardware, and which is best for your restaurant type.",
    type: "comparison" as const,
  },
  {
    slug: "toast-vs-touchbistro",
    title: "Toast vs TouchBistro (2026): Restaurant POS Showdown",
    excerpt:
      "Android vs iPad POS — compare pricing, hardware, features, online ordering, and AI tools to find the right fit for your restaurant.",
    type: "comparison" as const,
  },
  {
    slug: "square-vs-clover",
    title: "Square vs Clover for Restaurants (2026): Which POS Wins?",
    excerpt:
      "Square's simplicity vs Clover's customizable hardware — a detailed comparison of pricing, features, and ease of use for restaurant owners.",
    type: "comparison" as const,
  },
  {
    slug: "best-restaurant-pos",
    title: "7 Best Restaurant POS Systems in 2026 (Tested & Ranked)",
    excerpt:
      "Compare the best restaurant POS systems. Toast, Square, TouchBistro, Clover, Lightspeed, SpotOn, and Revel ranked on features and cost.",
    type: "best-of" as const,
  },
];

export default function RestaurantsPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
