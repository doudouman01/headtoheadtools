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
  {
    slug: "fishbowl-vs-cin7",
    title: "Fishbowl vs Cin7 (2026): Inventory Management Compared",
    excerpt:
      "Fishbowl's QuickBooks integration vs Cin7's multichannel power — warehouse management, pricing, and scalability compared.",
    type: "comparison" as const,
  },
  {
    slug: "inflow-vs-zoho-inventory",
    title: "inFlow vs Zoho Inventory (2026): Best for Small Business?",
    excerpt:
      "inFlow's desktop simplicity vs Zoho's cloud ecosystem — order management, pricing, and integrations compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-inventory-software",
    title: "7 Best Inventory Management Software (2026): Track Stock Smarter",
    excerpt:
      "Compare the top inventory tools. We ranked Cin7, Zoho Inventory, Fishbowl, inFlow, Sortly, Katana and DEAR Systems on features and pricing.",
    type: "best-of" as const,
  },
];

export default function InventoryPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
