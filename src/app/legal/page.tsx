import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("legal")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Practice Management, Billing & Case Tracking`,
  description: sector.description,
  alternates: getAlternates("/legal"),
};

const articles = [
  {
    slug: "clio-vs-practicepanther",
    title: "Clio vs PracticePanther (2026): Legal Software Compared",
    excerpt:
      "Compare case management, billing, integrations, and client portals to find the best practice management software for your law firm.",
    type: "comparison" as const,
  },
  {
    slug: "mycase-vs-clio",
    title: "MyCase vs Clio (2026): Legal Practice Management Compared",
    excerpt:
      "MyCase's built-in payments vs Clio's integration ecosystem — case management, billing, and client communication compared.",
    type: "comparison" as const,
  },
  {
    slug: "smokeball-vs-practicepanther",
    title: "Smokeball vs PracticePanther (2026): Best for Small Law Firms?",
    excerpt:
      "Smokeball's automatic time tracking vs PracticePanther's flexibility — billing, document management, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "lawpay-vs-zola-suite",
    title: "LawPay vs Zola Suite (2026): Legal Payments vs All-in-One Practice Management",
    excerpt:
      "LawPay vs Zola Suite (CARET Legal) compared: payment processing, billing, practice management, and pricing for law firms.",
    type: "comparison" as const,
  },
  {
    slug: "casepeer-vs-filevine",
    title: "CASEpeer vs Filevine (2026): PI-Focused vs Enterprise Legal Software",
    excerpt:
      "CASEpeer vs Filevine compared: pricing, PI case management, automation, and scalability. Find the best legal software for your firm.",
    type: "comparison" as const,
  },
  {
    slug: "rocket-matter-vs-cosmolex",
    title: "Rocket Matter vs CosmoLex (2026): Billing Power vs All-in-One Legal Software",
    excerpt:
      "Rocket Matter vs CosmoLex compared: pricing, billing, legal accounting, and practice management features. Find the best fit for your firm.",
    type: "comparison" as const,
  },
  {
    slug: "best-legal-software",
    title: "7 Best Legal Software (2026): Practice Management & Billing",
    excerpt:
      "Compare the top legal practice management tools. We ranked Clio, PracticePanther, MyCase, Smokeball, CosmoLex, Rocket Matter and more for 2026.",
    type: "best-of" as const,
  },
];

export default function LegalPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
