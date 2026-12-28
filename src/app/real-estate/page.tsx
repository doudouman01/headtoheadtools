import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("real-estate")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM, Lead Gen & AI Tools`,
  description: sector.description,
  alternates: getAlternates("/real-estate"),
};

const articles = [
  {
    slug: "follow-up-boss-vs-kvcore",
    title: "Follow Up Boss vs kvCORE (2026): Best CRM for Real Estate Agents",
    excerpt:
      "Two of the most popular real estate CRMs compared on lead management, automation, IDX websites, pricing, and which fits your business model.",
    type: "comparison" as const,
  },
  {
    slug: "chime-vs-sierra-interactive",
    title: "Chime vs Sierra Interactive (2026): Premium Lead Gen Platforms",
    excerpt:
      "AI-powered PPC vs best-in-class IDX and SEO — compare two premium real estate platforms for teams and brokerages.",
    type: "comparison" as const,
  },
  {
    slug: "follow-up-boss-vs-wise-agent",
    title: "Follow Up Boss vs Wise Agent (2026): Premium vs Budget Real Estate CRM",
    excerpt:
      "Follow Up Boss vs Wise Agent compared: pricing, lead management, automation, and integrations for real estate professionals.",
    type: "comparison" as const,
  },
  {
    slug: "buildium-vs-appfolio",
    title: "Buildium vs AppFolio (2026): Property Management Software Compared",
    excerpt:
      "Buildium vs AppFolio compared: pricing, tenant management, accounting, and which fits your property portfolio size.",
    type: "comparison" as const,
  },
  {
    slug: "carrot-vs-agentfire",
    title: "Carrot vs AgentFire (2026): Best Real Estate Website Builder",
    excerpt:
      "Carrot vs AgentFire compared: pricing, SEO, lead generation, and IDX for real estate investors and agents.",
    type: "comparison" as const,
  },
  {
    slug: "placester-vs-real-geeks",
    title: "Placester vs Real Geeks (2026): DIY vs Full-Stack Real Estate Platform",
    excerpt:
      "Placester vs Real Geeks compared: pricing, website builder, CRM, PPC, and lead generation for real estate agents.",
    type: "comparison" as const,
  },
  {
    slug: "best-real-estate-crm",
    title: "7 Best Real Estate CRM Software in 2026 (Ranked)",
    excerpt:
      "Compare the best real estate CRMs for agents and teams. Follow Up Boss, kvCORE, LionDesk, and more ranked on leads, automation, and pricing.",
    type: "best-of" as const,
  },
  {
    slug: "sellsy-vs-pipedrive-immobilier",
    title: "Sellsy vs Pipedrive for Real Estate (2027): French CRM vs Pipeline Specialist",
    excerpt:
      "Sellsy vs Pipedrive for real estate: pricing, invoicing, pipeline management, and which generalist CRM fits French agencies.",
    type: "comparison" as const,
  },
  {
    slug: "monday-crm-vs-hubspot-immobilier",
    title: "Monday CRM vs HubSpot for Real Estate (2027): Workflow Flexibility vs Marketing Power",
    excerpt:
      "Monday CRM vs HubSpot for real estate agents: pricing, marketing automation, and which CRM fits modern agencies.",
    type: "comparison" as const,
  },
  {
    slug: "meilleurs-logiciels-immobiliers-france-2027",
    title: "10 Best Real Estate Software in France 2027 (Ranked)",
    excerpt:
      "Top 10 real estate software for French agents: Hektor, Apimo, Modelo, Sellsy, Pipedrive, Monday, HubSpot and more ranked.",
    type: "best-of" as const,
  },
  {
    slug: "hektor-vs-modelo",
    title: "Hektor vs Modelo (2027): Independent Agency vs Mandataire Network Software",
    excerpt:
      "Hektor vs Modelo (ex-Netty) compared: pricing, network management, and which fits independent agencies vs mandataire networks.",
    type: "comparison" as const,
  },
  {
    slug: "hektor-vs-apimo",
    title: "Hektor vs Apimo (2027): Best Real Estate Software for French Agencies",
    excerpt:
      "France's two leading real estate CRMs compared on pricing, features, compliance, and international reach.",
    type: "comparison" as const,
  },
  {
    slug: "best-real-estate-software-2027",
    title: "10 Best Real Estate Software Tools for 2027 (Ranked)",
    excerpt:
      "Compare the top real estate software for agents, teams, and investors. CRM, property management, websites, and deal analysis ranked.",
    type: "best-of" as const,
  },
];

export default function RealEstatePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
