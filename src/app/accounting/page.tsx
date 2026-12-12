import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("accounting")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Bookkeeping, Invoicing & Financial Management`,
  description: sector.description,
  alternates: getAlternates("/accounting"),
};

const articles = [
  {
    slug: "quickbooks-vs-xero",
    title: "QuickBooks vs Xero (2026): Which Accounting Software Is Better?",
    excerpt:
      "Compare pricing, invoicing, payroll, bank reconciliation, and reporting to pick the best accounting platform for your business.",
    type: "comparison" as const,
  },
];

export default function AccountingPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
