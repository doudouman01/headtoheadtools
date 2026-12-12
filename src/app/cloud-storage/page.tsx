import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("cloud-storage")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — File Storage, Sharing & Team Collaboration`,
  description: sector.description,
  alternates: getAlternates("/cloud-storage"),
};

const articles = [
  {
    slug: "google-drive-vs-dropbox",
    title: "Google Drive vs Dropbox (2026): Which Cloud Storage Wins?",
    excerpt:
      "Compare storage, pricing, collaboration, and file sync to find the best cloud storage for your team.",
    type: "comparison" as const,
  },
  {
    slug: "onedrive-vs-google-drive",
    title: "OneDrive vs Google Drive (2026): Which Cloud Storage Is Better?",
    excerpt:
      "Microsoft's Office integration vs Google's collaboration suite — storage, pricing, and productivity features compared.",
    type: "comparison" as const,
  },
  {
    slug: "box-vs-dropbox",
    title: "Box vs Dropbox (2026): Business Cloud Storage Compared",
    excerpt:
      "Box's enterprise security vs Dropbox's simplicity — file sharing, compliance, integrations, and pricing compared.",
    type: "comparison" as const,
  },
];

export default function CloudStoragePagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
