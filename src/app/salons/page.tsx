import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("salons")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Booking & Scheduling`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/salons" },
};

export default function SalonsPage() {
  return <SectorHub sector={sector} articles={[]} />;
}
