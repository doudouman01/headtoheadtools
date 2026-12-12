import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("esignature")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — Electronic Signatures, Contracts & Document Workflows`,
  description: sector.description,
  alternates: getAlternates("/esignature"),
};

const articles = [
  {
    slug: "docusign-vs-pandadoc",
    title: "DocuSign vs PandaDoc (2026): E-Signature Software Compared",
    excerpt:
      "Compare e-signatures, proposals, document workflows, and pricing to find the best tool for your business.",
    type: "comparison" as const,
  },
];

export default function EsignaturePagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
