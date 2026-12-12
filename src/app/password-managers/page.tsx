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
  {
    slug: "bitwarden-vs-1password",
    title: "Bitwarden vs 1Password (2026): Open-Source vs Premium",
    excerpt:
      "Bitwarden's open-source value vs 1Password's polished experience — security, pricing, and family plans compared.",
    type: "comparison" as const,
  },
  {
    slug: "dashlane-vs-lastpass",
    title: "Dashlane vs LastPass (2026): Password Managers Compared",
    excerpt:
      "Dashlane's built-in VPN vs LastPass's free tier — security, features, pricing, and breach history compared.",
    type: "comparison" as const,
  },
  {
    slug: "best-password-managers",
    title: "7 Best Password Managers (2026): Secure Your Accounts",
    excerpt:
      "Compare the top password managers. We ranked 1Password, Bitwarden, Dashlane, LastPass, NordPass, Keeper and RoboForm on security, features and price.",
    type: "best-of" as const,
  },
];

export default function PasswordManagersPagePage() {
  return <SectorHub sector={sector} articles={articles} />;
}
