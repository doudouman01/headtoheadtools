import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("entrepreneurs")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Funnels, Courses & All-in-One`,
  description: sector.description,
  alternates: getAlternates("/entrepreneurs"),
};

const articles = [
  {
    slug: "clickfunnels-vs-systeme-io",
    title: "ClickFunnels vs Systeme.io (2027): Premium Funnels vs Free All-in-One",
    excerpt:
      "US premium funnel builder at $97/month vs French free all-in-one platform — is ClickFunnels worth 4x the price?",
    type: "comparison" as const,
  },
  {
    slug: "systeme-io-vs-kajabi",
    title: "Systeme.io vs Kajabi (2027): Free Entry vs Premium All-in-One",
    excerpt:
      "Free French platform vs premium US all-in-one with email, courses, and podcasts — best value for solopreneurs?",
    type: "comparison" as const,
  },
  {
    slug: "clickfunnels-vs-wordpress",
    title: "ClickFunnels vs WordPress (2027): Done-for-You vs DIY Freedom",
    excerpt:
      "Turnkey funnel builder at $97/month vs free CMS with unlimited customization — speed or flexibility?",
    type: "comparison" as const,
  },
  {
    slug: "monday-vs-notion",
    title: "Monday.com vs Notion (2027): Structured PM vs Flexible Workspace",
    excerpt:
      "Visual project management with automations vs all-in-one workspace with docs and databases — which organizes your solo business better?",
    type: "comparison" as const,
  },
  {
    slug: "best-entrepreneur-software-2027",
    title: "Top 10 Best Software for Entrepreneurs & Solopreneurs 2027",
    excerpt:
      "Funnels, courses, CRM, email, project management, and automation — the essential stack for every online business ranked and reviewed.",
    type: "best-of" as const,
  },
];

export default function EntrepreneursPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
