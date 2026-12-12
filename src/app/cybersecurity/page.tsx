import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("cybersecurity")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — Security, VPN, Antivirus & Password Management`,
  description: sector.description,
  alternates: getAlternates("/cybersecurity"),
};

const articles = [
  {
    slug: "nordvpn-vs-surfshark",
    title: "NordVPN vs Surfshark (2026): Which VPN Is Better?",
    excerpt:
      "Compare speed, security, pricing, and features to find the best VPN for privacy and streaming.",
    type: "comparison" as const,
  },
];

export default function CybersecurityPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
