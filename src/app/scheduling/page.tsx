import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("scheduling")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — Online Booking, Calendars & Client Scheduling`,
  description: sector.description,
  alternates: getAlternates("/scheduling"),
};

const articles = [
  {
    slug: "calendly-vs-acuity",
    title: "Calendly vs Acuity Scheduling (2026): Best Booking Tool?",
    excerpt:
      "Compare booking flows, payments, integrations, and pricing to find the right scheduling tool for your business.",
    type: "comparison" as const,
  },
  {
    slug: "cal-com-vs-calendly",
    title: "Cal.com vs Calendly (2026): Open-Source vs Market Leader",
    excerpt:
      "Cal.com's open-source flexibility vs Calendly's polished experience — self-hosting, pricing, and integrations compared.",
    type: "comparison" as const,
  },
  {
    slug: "savvycal-vs-calendly",
    title: "SavvyCal vs Calendly (2026): Best Scheduling Experience?",
    excerpt:
      "SavvyCal's personalized booking vs Calendly's simplicity — overlay calendars, pricing, and user experience compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-scheduling-software",
    title: "7 Best Scheduling Software in 2026 (Tested & Ranked)",
    excerpt:
      "Compare the best scheduling software for businesses. Calendly, Acuity, Cal.com, SavvyCal, Doodle, and more ranked on features and pricing.",
    type: "best-of" as const,
  },
];

export default function SchedulingPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
