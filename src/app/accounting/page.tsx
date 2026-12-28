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
    slug: "quickbooks-vs-freshbooks",
    title: "QuickBooks vs FreshBooks (2027): Best Accounting Software",
    excerpt:
      "The #1 accounting platform vs the freelancer favorite — pricing, invoicing, payroll, and reporting compared.",
    type: "comparison" as const,
  },
  {
    slug: "quickbooks-vs-sage",
    title: "QuickBooks vs Sage (2027): Cloud Leader vs European Veteran",
    excerpt:
      "US cloud standard vs UK/EU accounting veteran — multi-currency, desktop options, and growth path compared.",
    type: "comparison" as const,
  },
  {
    slug: "xero-vs-wave",
    title: "Xero vs Wave (2027): Premium Cloud vs Free Accounting",
    excerpt:
      "International cloud accounting vs 100% free bookkeeping — when to stay free and when to upgrade.",
    type: "comparison" as const,
  },
  {
    slug: "zoho-books-vs-freshbooks",
    title: "Zoho Books vs FreshBooks (2027): Ecosystem vs Invoice Specialist",
    excerpt:
      "Free Zoho ecosystem vs premium invoicing UX — automation, pricing, and time tracking compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-accounting-software-2027",
    title: "Top 10 Best Accounting Software 2027",
    excerpt:
      "QuickBooks, Xero, FreshBooks, Wave, Zoho, Sage, Pennylane — ranked by category with stacks by business size.",
    type: "best-of" as const,
  },
  {
    slug: "quickbooks-vs-xero",
    title: "QuickBooks vs Xero (2026): Which Accounting Software Is Better?",
    excerpt:
      "Compare pricing, invoicing, payroll, bank reconciliation, and reporting to pick the best accounting platform.",
    type: "comparison" as const,
  },
  {
    slug: "freshbooks-vs-quickbooks",
    title: "FreshBooks vs QuickBooks (2026): Best Accounting Software?",
    excerpt:
      "FreshBooks simplicity vs QuickBooks power — pricing, invoicing, reporting, and tax features compared.",
    type: "comparison" as const,
  },
  {
    slug: "wave-vs-zoho-books",
    title: "Wave vs Zoho Books (2026): Free Accounting Software Compared",
    excerpt:
      "Two free accounting platforms compared — which one is better for freelancers and micro-businesses?",
    type: "comparison" as const,
  },
  {
    slug: "best-accounting-software",
    title: "7 Best Accounting Software (2026): Manage Your Finances",
    excerpt:
      "Compare QuickBooks, Xero, FreshBooks, Wave, Sage, and more — ranked for small businesses.",
    type: "best-of" as const,
  },
];

export default function AccountingPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
