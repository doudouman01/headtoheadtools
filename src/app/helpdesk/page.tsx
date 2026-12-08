import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";

const sector = getSector("helpdesk")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Customer Support, Ticketing & Live Chat`,
  description: sector.description,
  alternates: { canonical: "https://www.headtoheadtools.com/helpdesk" },
};

const articles = [
  {
    slug: "zendesk-vs-freshdesk",
    title: "Zendesk vs Freshdesk (2026): Help Desk Software Compared",
    excerpt:
      "Compare ticketing, omnichannel support, AI features, and pricing to find the right helpdesk for your support team.",
    type: "comparison" as const,
  },
];

export default function HelpdeskPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
