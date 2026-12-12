import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("salons")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Booking & Scheduling`,
  description: sector.description,
  alternates: getAlternates("/salons"),
};

const articles = [
  {
    slug: "vagaro-vs-fresha",
    title: "Vagaro vs Fresha (2026): Best Booking Software for Salons",
    excerpt:
      "The two most popular salon booking platforms compared on pricing, features, payment processing, and which is best for your salon.",
    type: "comparison" as const,
  },
  {
    slug: "booksy-vs-vagaro",
    title: "Booksy vs Vagaro (2026): Which Salon Booking Platform Wins?",
    excerpt:
      "Marketplace discovery vs all-in-one management — compare pricing, features, POS, and marketing tools for salons and spas.",
    type: "comparison" as const,
  },
  {
    slug: "glossgenius-vs-fresha",
    title: "GlossGenius vs Fresha (2026): Flat Fee vs Free-with-Commission",
    excerpt:
      "Design-forward flat-fee model vs free platform with commission — which salon management tool is right for your business?",
    type: "comparison" as const,
  },
  {
    slug: "best-salon-software",
    title: "7 Best Salon Software in 2026 (Tested & Ranked)",
    excerpt:
      "Compare the best salon and spa software. Vagaro, Fresha, Booksy, GlossGenius, Boulevard, Mangomint, and Meevo ranked for booking and management.",
    type: "best-of" as const,
  },
];

export default function SalonsPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
