import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("coaches")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — CRM & Practice Management`,
  description: sector.description,
  alternates: getAlternates("/coaches"),
};

const articles = [
  {
    slug: "honeybook-vs-dubsado",
    title: "HoneyBook vs Dubsado (2026): Best CRM for Coaches & Therapists",
    excerpt:
      "The two most popular client management platforms compared on pricing, ease of use, automations, and which fits coaches and therapists best.",
    type: "comparison" as const,
  },
  {
    slug: "simplepractice-vs-practice-better",
    title: "SimplePractice vs Practice Better (2026): Which EHR Platform Wins?",
    excerpt:
      "Insurance-first EHR vs wellness practice platform — compare pricing, AI charting, telehealth, and group practice costs.",
    type: "comparison" as const,
  },
  {
    slug: "paperbell-vs-coachaccountable",
    title: "Paperbell vs CoachAccountable (2026): Coaching Platforms Compared",
    excerpt:
      "Package selling vs accountability tracking — compare pricing, features, and which coaching platform fits your practice.",
    type: "comparison" as const,
  },
  {
    slug: "best-coaching-software",
    title: "Best Coaching Software (2026): Top 7 Platforms Ranked",
    excerpt:
      "Compare the 7 best coaching software platforms in 2026 — HoneyBook, Practice Better, and more — for scheduling, billing, and clients.",
    type: "best-of" as const,
  },
  {
    slug: "calendly-vs-acuity",
    title: "Calendly vs Acuity Scheduling (2027): Best Scheduling for Coaches",
    excerpt:
      "Free scheduling simplicity vs paid appointment booking with payments — which tool fits your coaching practice?",
    type: "comparison" as const,
  },
  {
    slug: "teachable-vs-thinkific",
    title: "Teachable vs Thinkific (2027): Best Course Platform for Coaches",
    excerpt:
      "Marketing-optimized course selling vs community-driven learning — which platform fits your coaching business?",
    type: "comparison" as const,
  },
  {
    slug: "kajabi-vs-teachable",
    title: "Kajabi vs Teachable (2027): All-in-One Premium vs Affordable Specialist",
    excerpt:
      "Premium all-in-one platform with email marketing and pipelines vs affordable course specialist — is centralizing everything worth 4x the price?",
    type: "comparison" as const,
  },
  {
    slug: "honeybook-vs-dubsado",
    title: "HoneyBook vs Dubsado (2027): Best CRM for Coaches and Consultants",
    excerpt:
      "Modern UX with quick setup vs deep customization for client management — which CRM fits your coaching practice?",
    type: "comparison" as const,
  },
  {
    slug: "best-coaching-software-2027",
    title: "Top 10 Best Software for Coaches and Consultants 2027",
    excerpt:
      "Scheduling, online courses, CRM, email marketing, community, and payments — the essential stack for every coaching business ranked and reviewed.",
    type: "best-of" as const,
  },
];

export default function CoachesPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
