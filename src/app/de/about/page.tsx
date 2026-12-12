import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/lib/hreflang";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Erfahren Sie mehr über HeadToHeadTools — wer wir sind und warum wir ehrliche SaaS-Vergleiche für Profis erstellen.",
  alternates: getLocalizedAlternates("/about", "de"),
  openGraph: {
    locale: "de_DE",
    title: "Über uns — HeadToHeadTools",
    description:
      "Erfahren Sie mehr über HeadToHeadTools — wer wir sind und warum wir ehrliche SaaS-Vergleiche für Profis erstellen.",
    siteName: "HeadToHeadTools",
  },
};

export default function DeAboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/de" className="hover:text-blue-600">
          Startseite
        </Link>{" "}
        / Über uns
      </nav>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Über HeadToHeadTools
      </h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-600">
        <p>
          HeadToHeadTools entstand aus Frustration. Jedes Mal, wenn wir
          Software für eine bestimmte Branche auswählen mussten, waren die
          ersten Google-Ergebnisse entweder gesponserte Listen, generische
          Rankings oder Blogartikel, die die Produkte offensichtlich nie
          getestet hatten.
        </p>
        <p>
          Wir haben uns entschieden, es anders zu machen. Jeder Vergleich auf
          dieser Seite ist auf eine bestimmte Branche und einen konkreten
          Anwendungsfall zugeschnitten. Wir vergleichen nicht &bdquo;die 50
          besten CRMs&ldquo; — wir vergleichen die 5 CRMs, die für Therapeuten
          wirklich relevant sind, oder die 7 Kassensysteme, zwischen denen
          Restaurantbesitzer tatsächlich schwanken.
        </p>
        <p>
          Unsere Methodik ist einfach: Wir analysieren Funktionen, Preise,
          Nutzerbewertungen und branchenspezifische Anforderungen. Wir
          organisieren alles in klaren, ehrlichen Vergleichen — einschließlich
          der Nachteile jedes Tools — damit Sie in Minuten statt Stunden eine
          fundierte Entscheidung treffen können.
        </p>
        <p>
          <strong>Unser Versprechen:</strong> Wir werden niemals ein Tool höher
          einstufen, weil es mehr zahlt. Wenn ein Tool für Ihren Anwendungsfall
          am besten geeignet ist, steht es an erster Stelle — ob es ein
          Affiliate-Programm hat oder nicht.
        </p>
      </div>
    </div>
  );
}
