import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/lib/hreflang";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Affiliate-Offenlegung",
  description:
    "Affiliate-Offenlegung von HeadToHeadTools — wie wir Einnahmen erzielen und welchen Einfluss das auf unsere Empfehlungen hat.",
  alternates: getLocalizedAlternates("/disclosure", "de"),
  openGraph: {
    locale: "de_DE",
    title: "Affiliate-Offenlegung — HeadToHeadTools",
    description:
      "Affiliate-Offenlegung von HeadToHeadTools — wie wir Einnahmen erzielen und welchen Einfluss das auf unsere Empfehlungen hat.",
    siteName: "HeadToHeadTools",
  },
};

export default function DeDisclosurePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/de" className="hover:text-blue-600">
          Startseite
        </Link>{" "}
        /{" "}
        <Link href="/de/about" className="hover:text-blue-600">
          Über uns
        </Link>{" "}
        / Offenlegung
      </nav>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Affiliate-Offenlegung
      </h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-600">
        <p>
          HeadToHeadTools.com ist eine unabhängige Website, die
          Seite-an-Seite-Vergleiche von Software für verschiedene Branchen
          anbietet.
        </p>
        <p>
          Einige Links auf dieser Website sind Affiliate-Links. Das bedeutet,
          wenn Sie auf einen Link klicken und ein Produkt abonnieren, erhalten
          wir möglicherweise eine Provision vom Softwareanbieter, ohne
          zusätzliche Kosten für Sie.
        </p>
        <p>
          <strong>Unser Versprechen an Sie:</strong>
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Affiliate-Beziehungen beeinflussen niemals unsere Rankings oder
            Empfehlungen.
          </li>
          <li>
            Wir vergleichen Tools auf Basis von Funktionen, Preisen,
            Nutzerbewertungen und tatsächlicher Leistung.
          </li>
          <li>
            Wir kennzeichnen immer, wenn ein Link ein Affiliate-Link ist.
          </li>
          <li>
            Wir nehmen Tools ohne Affiliate-Programm auf, wenn sie einen
            Platz im Vergleich verdienen.
          </li>
        </ul>
        <p>
          Diese Einnahmen helfen uns, die Website online zu halten, unsere
          Recherche-Tools zu finanzieren und weiterhin qualitativ hochwertige,
          unvoreingenommene Vergleiche zu erstellen. Vielen Dank für Ihre
          Unterstützung.
        </p>
      </div>
    </div>
  );
}
