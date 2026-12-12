import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("inventory")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — Stock Tracking, Warehousing & Order Management`,
  description: sector.description,
  alternates: getAlternates("/inventory"),
};

const articles = [
  {
    slug: "cin7-vs-zoho-inventory",
    title: "Cin7 vs Zoho Inventory (2026): Inventory Software Compared",
    excerpt:
      "Compare multichannel selling, pricing, warehouse management, and scalability for small business inventory.",
    type: "comparison" as const,
  },
];

export default function InventoryPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
