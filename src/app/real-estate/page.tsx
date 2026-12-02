import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("real-estate")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM, Lead Gen & AI Tools`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/real-estate" },
};

export default function RealEstatePage() {
  return <SectorHub sector={sector} articles={[]} />;
}
