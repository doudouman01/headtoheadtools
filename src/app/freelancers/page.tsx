import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("freelancers")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Invoicing & Business Management`,
  description: sector.description,
  alternates: getAlternates("/freelancers"),
};

const articles = [
  {
    slug: "freshbooks-vs-wave",
    title: "FreshBooks vs Wave (2026): Best Accounting Software for Freelancers",
    excerpt: "FreshBooks vs Wave compared on invoicing, expense tracking, pricing, and which fits solo freelancers vs growing businesses.",
    type: "comparison" as const,
  },
  {
    slug: "bonsai-vs-honeybook",
    title: "Bonsai vs HoneyBook (2026): Best Business Management for Freelancers",
    excerpt: "Solo freelancer tools vs creative business clientflow — compare contracts, invoicing, proposals, and automation features.",
    type: "comparison" as const,
  },
  {
    slug: "quickbooks-vs-xero",
    title: "QuickBooks vs Xero (2026): Accounting Software Showdown",
    excerpt: "North America's tax powerhouse vs global value with unlimited users — which accounting platform fits your freelance business?",
    type: "comparison" as const,
  },
  {
    slug: "best-freelancer-tools",
    title: "7 Best Freelancer Tools (2026): Invoicing, Accounting & More",
    excerpt:
      "Compare the top tools for freelancers. We ranked FreshBooks, Wave, Bonsai, HoneyBook, QuickBooks Self-Employed, AND CO and Xero for 2026.",
    type: "best-of" as const,
  },
];

export default function FreelancersPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
