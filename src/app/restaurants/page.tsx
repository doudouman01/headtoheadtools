import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("restaurants")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — POS, Ordering & Management`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/restaurants" },
};

const articles = [
  {
    slug: "toast-vs-square",
    title: "Toast vs Square for Restaurants (2026): Which POS Is Right for You?",
    excerpt:
      "Two of the most popular restaurant POS systems compared on pricing, features, hardware, and which is best for your restaurant type.",
    type: "comparison" as const,
  },
];

export default function RestaurantsPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
