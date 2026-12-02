import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("coaches")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM & Practice Management`,
  description: sector.description,
  alternates: { canonical: "https://headtoheadtools.com/coaches" },
};

export default function CoachesPage() {
  return <SectorHub sector={sector} articles={[]} />;
}
