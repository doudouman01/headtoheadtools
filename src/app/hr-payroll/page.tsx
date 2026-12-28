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
    slug: "bamboohr-vs-gusto",
    title: "BambooHR vs Gusto (2027): Best HR Software for SMBs",
    excerpt:
      "BambooHR's people management vs Gusto's payroll-first approach — pricing, HR features, onboarding, and performance reviews compared.",
    type: "comparison" as const,
  },
  {
    slug: "workable-vs-breezy",
    title: "Workable vs Breezy HR (2027): Best ATS for Recruiting",
    excerpt:
      "Enterprise AI sourcing vs accessible drag-and-drop recruiting — pricing, pipelines, and hiring workflows compared.",
    type: "comparison" as const,
  },
  {
    slug: "monday-hr-vs-bamboohr",
    title: "Monday.com vs BambooHR (2027): Flexible Platform vs Dedicated HR",
    excerpt:
      "Custom flexibility at $12/user vs purpose-built HR at $10/employee — workflows, features, and value compared.",
    type: "comparison" as const,
  },
  {
    slug: "remote-vs-deel",
    title: "Remote vs Deel (2027): Best EOR for Global Hiring",
    excerpt:
      "Transparent owned-entity EOR vs all-in-one global HR platform — pricing, country coverage, and compliance compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-hr-software-2027",
    title: "Top 10 Best HR Software 2027: Complete Guide",
    excerpt:
      "BambooHR, Gusto, Workable, Deel, Remote, Monday.com, and more — ranked by category with recommended stacks by team size.",
    type: "best-of" as const,
  },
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
  {
    slug: "best-hr-payroll-software",
    title: "7 Best HR & Payroll Software (2026): Manage People & Pay",
    excerpt:
      "Compare the top HR and payroll platforms. We ranked Gusto, ADP, Rippling, Paychex, BambooHR, Paylocity and Deel on features, pricing and ease of use.",
    type: "best-of" as const,
  },
];

export default function HrPayrollPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
