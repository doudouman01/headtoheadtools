import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("email-marketing")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Automation, Campaigns & Newsletter Tools`,
  description: sector.description,
  alternates: getAlternates("/email-marketing"),
};

const articles = [
  {
    slug: "activecampaign-vs-mailchimp",
    title: "ActiveCampaign vs Mailchimp (2026): Which Email Tool Wins?",
    excerpt:
      "Compare automation depth, pricing, CRM features, and deliverability to find the right email marketing platform for your business.",
    type: "comparison" as const,
  },
  {
    slug: "convertkit-vs-mailchimp",
    title: "ConvertKit vs Mailchimp (2026): Best Email for Creators?",
    excerpt:
      "ConvertKit's creator focus vs Mailchimp's all-purpose tools — automation, landing pages, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "brevo-vs-mailchimp",
    title: "Brevo vs Mailchimp (2026): Which Email Platform Wins?",
    excerpt:
      "Brevo's unlimited contacts vs Mailchimp's ecosystem — email, SMS, automation, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "convertkit-vs-activecampaign",
    title: "ConvertKit vs ActiveCampaign (2026): Creator Simplicity vs Automation Power",
    excerpt:
      "ConvertKit (Kit) vs ActiveCampaign compared on pricing, automation, ease of use, and deliverability for your email marketing.",
    type: "comparison" as const,
  },
  {
    slug: "getresponse-vs-aweber",
    title: "GetResponse vs AWeber (2026): Modern All-in-One vs Classic Reliability",
    excerpt:
      "GetResponse vs AWeber compared on pricing, automation, webinars, and deliverability. Find the best email marketing platform.",
    type: "comparison" as const,
  },
  {
    slug: "mailerlite-vs-constant-contact",
    title: "MailerLite vs Constant Contact (2026): Budget Underdog vs Legacy Brand",
    excerpt:
      "MailerLite vs Constant Contact compared on pricing, features, automation, and ease of use. Find the right email tool for your budget.",
    type: "comparison" as const,
  },
  {
    slug: "klicktipp-vs-mailchimp",
    title: "KlickTipp vs Mailchimp (2026): German DACH Champion vs Global Leader",
    excerpt:
      "KlickTipp vs Mailchimp compared for the German market. Pricing, GDPR, automation, and tag-based CRM — which email tool wins?",
    type: "comparison" as const,
  },
  {
    slug: "best-email-marketing",
    title: "Best Email Marketing Software (2026): Top 7 Platforms Ranked",
    excerpt:
      "Compare the 7 best email marketing platforms in 2026 — Mailchimp, ActiveCampaign, ConvertKit, and more — ranked on automation and value.",
    type: "best-of" as const,
  },
];

export default function EmailMarketingPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
