import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("restaurants")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — POS, Ordering & Management`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/restaurants" },
};

export default function RestaurantsPage() {
  return <SectorHub sector={sector} articles={[]} />;
}
