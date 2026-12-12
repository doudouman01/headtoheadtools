import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("project-management")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Task Tracking, Collaboration & Workflows`,
  description: sector.description,
  alternates: getAlternates("/project-management"),
};

const articles = [
  {
    slug: "asana-vs-monday",
    title: "Asana vs Monday.com (2026): Project Management Showdown",
    excerpt:
      "Compare task management, pricing, views, and automations to find the right project management tool for your team.",
    type: "comparison" as const,
  },
];

export default function ProjectManagementPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
