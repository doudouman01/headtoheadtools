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
  {
    slug: "clickup-vs-asana",
    title: "ClickUp vs Asana (2026): Which Project Tool Wins?",
    excerpt:
      "ClickUp's all-in-one approach vs Asana's focused simplicity — features, pricing, and customization compared.",
    type: "comparison" as const,
  },
  {
    slug: "trello-vs-monday",
    title: "Trello vs Monday.com (2026): Kanban vs Work OS",
    excerpt:
      "Trello's visual boards vs Monday.com's powerful work OS — project views, automation, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-project-management",
    title: "7 Best Project Management Tools in 2026 (Tested & Ranked)",
    excerpt:
      "Compare the best project management software. Asana, Monday.com, ClickUp, Trello, Notion, Basecamp, and Wrike ranked by features and pricing.",
    type: "best-of" as const,
  },
];

export default function ProjectManagementPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
