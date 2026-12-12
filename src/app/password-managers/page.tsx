import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("password-managers")!;

export const metadata: Metadata = {
    title: `Best Software for ${sector.name} — Password Vaults, Team Security & Credential Sharing`,
  description: sector.description,
  alternates: getAlternates("/password-managers"),
};

const articles = [
  {
    slug: "1password-vs-lastpass",
    title: "1Password vs LastPass (2026): Best Password Manager?",
    excerpt:
      "Compare security, pricing, features, and ease of use to find the best password manager for you.",
    type: "comparison" as const,
  },
];

export default function PasswordManagersPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
