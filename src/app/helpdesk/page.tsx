import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("helpdesk")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Customer Support, Ticketing & Live Chat`,
  description: sector.description,
  alternates: getAlternates("/helpdesk"),
};

const articles = [
  {
    slug: "zendesk-vs-freshdesk",
    title: "Zendesk vs Freshdesk (2026): Help Desk Software Compared",
    excerpt:
      "Compare ticketing, omnichannel support, AI features, and pricing to find the right helpdesk for your support team.",
    type: "comparison" as const,
  },
  {
    slug: "intercom-vs-zendesk",
    title: "Intercom vs Zendesk (2026): Customer Support Platforms Compared",
    excerpt:
      "Intercom's conversational approach vs Zendesk's ticketing power — AI bots, pricing, and omnichannel support compared.",
    type: "comparison" as const,
  },
  {
    slug: "helpscout-vs-freshdesk",
    title: "Help Scout vs Freshdesk (2026): Best Help Desk for Small Teams?",
    excerpt:
      "Help Scout's simplicity vs Freshdesk's feature depth — shared inbox, automation, and pricing compared for growing teams.",
    type: "comparison" as const,
  },
  {
    slug: "best-helpdesk-software",
    title: "7 Best Helpdesk Software (2026): Customer Support Platforms",
    excerpt:
      "Compare the top helpdesk tools. We ranked Zendesk, Freshdesk, Intercom, Help Scout, Zoho Desk, HappyFox and Kayako on features and pricing.",
    type: "best-of" as const,
  },
];

export default function HelpdeskPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
