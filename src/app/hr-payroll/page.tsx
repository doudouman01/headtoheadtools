import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("hr-payroll")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — HR Management, Payroll & Employee Onboarding`,
  description: sector.description,
  alternates: getAlternates("/hr-payroll"),
};

const articles = [
  {
    slug: "gusto-vs-adp",
    title: "Gusto vs ADP (2026): Payroll & HR Software Compared",
    excerpt:
      "Compare payroll processing, benefits, onboarding, and compliance features to find the right HR platform for your company.",
    type: "comparison" as const,
  },
  {
    slug: "rippling-vs-gusto",
    title: "Rippling vs Gusto (2026): HR & Payroll Platforms Compared",
    excerpt:
      "Rippling's IT + HR unification vs Gusto's payroll simplicity — benefits, onboarding, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "paychex-vs-adp",
    title: "Paychex vs ADP (2026): Payroll Giants Compared",
    excerpt:
      "Paychex's small business focus vs ADP's enterprise scale — payroll, HR, benefits, and pricing compared.",
    type: "comparison" as const,
  },
];

export default function HrPayrollPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
