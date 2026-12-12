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
  {
    slug: "adobe-sign-vs-docusign",
    title: "Adobe Sign vs DocuSign (2026): E-Signature Platforms Compared",
    excerpt:
      "Adobe's Creative Cloud integration vs DocuSign's market leadership — features, pricing, and compliance compared.",
    type: "comparison" as const,
  },
  {
    slug: "hellosign-vs-docusign",
    title: "HelloSign vs DocuSign (2026): Simple vs Enterprise E-Signatures",
    excerpt:
      "Dropbox Sign's simplicity vs DocuSign's enterprise power — pricing, API, templates, and ease of use compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-esignature-software",
    title: "7 Best E-Signature Software (2026): Contracts Signed Faster",
    excerpt:
      "Compare the top e-signature tools for 2026. We ranked DocuSign, PandaDoc, Adobe Sign, HelloSign, SignNow, Jotform Sign and airSlate on ease of use and pricing.",
    type: "best-of" as const,
  },
];

export default function EsignaturePagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
