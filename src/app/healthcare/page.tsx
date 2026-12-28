import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("healthcare")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Scheduling, Clinical Tools & Decision Support`,
  description: sector.description,
  alternates: getAlternates("/healthcare"),
};

const articles = [
  {
    slug: "doctolib-vs-maiia",
    title: "Doctolib vs Maiia (2027): Best Medical Scheduling in France",
    excerpt:
      "Market leader at ~135 EUR/month vs Cegedim challenger at ~99 EUR/month — which platform fits your medical practice?",
    type: "comparison" as const,
  },
  {
    slug: "dragon-medical-vs-nvoq",
    title: "Dragon Medical One vs nVoq (2027): Best Medical Dictation",
    excerpt:
      "Microsoft/Nuance industry standard at $79-99/month vs cloud-based alternative — accuracy, EHR integration, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "uptodate-vs-dynamed",
    title: "UpToDate vs DynaMed (2027): Best Clinical Decision Support",
    excerpt:
      "World #1 at $579/year vs EBSCO alternative with Dyna AI — evidence coverage, CME credits, and value compared.",
    type: "comparison" as const,
  },
  {
    slug: "doctolib-vs-zocdoc",
    title: "Doctolib vs Zocdoc (2027): EU vs US Medical Scheduling",
    excerpt:
      "European leader (80M+ patients, France/Germany/Italy) vs American leader — two approaches to online medical booking compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-healthcare-software-2027",
    title: "Top 10 Best Software for Healthcare Professionals 2027",
    excerpt:
      "Scheduling, dictation, clinical decision support, practice management, and telemedicine — the essential stack for every medical practice.",
    type: "best-of" as const,
  },
];

export default function HealthcarePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
