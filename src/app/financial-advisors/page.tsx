import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("financial-advisors")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM, Planning & Compliance Tools`,
  description: sector.description,
  alternates: getAlternates("/financial-advisors"),
};

const articles = [
  {
    slug: "wealthbox-vs-redtail",
    title: "Wealthbox vs Redtail CRM (2027): Best CRM for Financial Advisors",
    excerpt:
      "Wealthbox vs Redtail CRM compared: pricing, features, integrations, and which CRM fits solo RIAs vs established firms.",
    type: "comparison" as const,
  },
  {
    slug: "monday-crm-vs-salesforce-financial-advisors",
    title: "Monday CRM vs Salesforce FSC (2027): Affordable Flexibility vs Enterprise Finance",
    excerpt:
      "Monday CRM vs Salesforce Financial Services Cloud: pricing, compliance, AUM tracking, and which fits your advisory firm.",
    type: "comparison" as const,
  },
  {
    slug: "hubspot-vs-zoho-crm-financial-advisors",
    title: "HubSpot vs Zoho CRM for Financial Advisors (2027): Marketing Power vs Value",
    excerpt:
      "HubSpot vs Zoho CRM for advisors: marketing automation, AI features, pricing, and which generalist CRM works best.",
    type: "comparison" as const,
  },
  {
    slug: "quickbooks-vs-freshbooks-financial-advisors",
    title: "QuickBooks vs FreshBooks for Financial Advisors (2027): Full Accounting vs Simplified",
    excerpt:
      "QuickBooks vs FreshBooks for financial professionals: pricing, reporting, payroll, and which accounting tool fits your practice.",
    type: "comparison" as const,
  },
  {
    slug: "best-financial-advisor-software-2027",
    title: "10 Best Software Tools for Financial Advisors in 2027 (Ranked)",
    excerpt:
      "Top 10 software for financial advisors: CRM, financial planning, portfolio management, and accounting tools ranked.",
    type: "best-of" as const,
  },
];

export default function FinancialAdvisorsPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
