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
  {
    slug: "freshbooks-vs-quickbooks",
    title: "FreshBooks vs QuickBooks (2026): Best Accounting Software?",
    excerpt:
      "FreshBooks simplicity vs QuickBooks power — pricing, invoicing, reporting, and tax features compared for small businesses.",
    type: "comparison" as const,
  },
  {
    slug: "wave-vs-zoho-books",
    title: "Wave vs Zoho Books (2026): Free vs Affordable Accounting",
    excerpt:
      "Wave's free platform vs Zoho Books' affordable power — invoicing, automation, and reporting compared for small businesses.",
    type: "comparison" as const,
  },
  {
    slug: "best-accounting-software",
    title: "Best Accounting Software (2026): Top 7 Tools Ranked",
    excerpt:
      "Compare the 7 best accounting software platforms for small businesses in 2026, ranked by pricing, features, ease of use, and value.",
    type: "best-of" as const,
  },
];

export default function AccountingPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
