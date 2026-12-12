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
  {
    slug: "expressvpn-vs-nordvpn",
    title: "ExpressVPN vs NordVPN (2026): Premium VPN Showdown",
    excerpt:
      "ExpressVPN's speed vs NordVPN's features — security protocols, server networks, streaming, and pricing compared.",
    type: "comparison" as const,
  },
  {
    slug: "protonvpn-vs-mullvad",
    title: "ProtonVPN vs Mullvad (2026): Best Privacy-Focused VPN?",
    excerpt:
      "ProtonVPN's Swiss privacy vs Mullvad's anonymous accounts — security, speed, and no-logs policies compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-vpn-services",
    title: "Best VPN Services (2026): Top 7 Providers Ranked",
    excerpt:
      "Compare the 7 best VPN services in 2026 — NordVPN, ExpressVPN, Surfshark, and more — ranked on speed, privacy, security, and value.",
    type: "best-of" as const,
  },
];

export default function CybersecurityPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
