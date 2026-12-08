import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("email-marketing")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Automation, Campaigns & Newsletter Tools`,
  description: sector.description,
  alternates: { canonical: "https://www.headtoheadtools.com/email-marketing" },
};

const articles = [
  {
    slug: "activecampaign-vs-mailchimp",
    title: "ActiveCampaign vs Mailchimp (2026): Which Email Tool Wins?",
    excerpt:
      "Compare automation depth, pricing, CRM features, and deliverability to find the right email marketing platform for your business.",
    type: "comparison" as const,
  },
];

export default function EmailMarketingPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
