import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/lib/hreflang";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Divulgation d'affiliation",
  description:
    "Divulgation d'affiliation HeadToHeadTools — comment nous générons des revenus et l'impact sur nos recommandations.",
  alternates: getLocalizedAlternates("/disclosure", "fr"),
  openGraph: {
    locale: "fr_FR",
    title: "Divulgation d'affiliation — HeadToHeadTools",
    description:
      "Divulgation d'affiliation HeadToHeadTools — comment nous générons des revenus et l'impact sur nos recommandations.",
    siteName: "HeadToHeadTools",
  },
};

export default function FrDisclosurePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/fr" className="hover:text-blue-600">
          Accueil
        </Link>{" "}
        /{" "}
        <Link href="/fr/about" className="hover:text-blue-600">
          À propos
        </Link>{" "}
        / Divulgation
      </nav>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Divulgation d&apos;affiliation
      </h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-600">
        <p>
          HeadToHeadTools.com est un site web indépendant qui propose des
          comparatifs côte à côte de logiciels pour différents secteurs
          d&apos;activité.
        </p>
        <p>
          Certains liens présents sur ce site sont des liens d&apos;affiliation.
          Cela signifie que si vous cliquez sur un lien et souscrivez à un
          produit, nous pouvons recevoir une commission de la part du fournisseur
          de logiciel, sans aucun coût supplémentaire pour vous.
        </p>
        <p>
          <strong>Notre engagement envers vous :</strong>
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Les relations d&apos;affiliation n&apos;influencent jamais nos
            classements ni nos recommandations.
          </li>
          <li>
            Nous comparons les outils sur la base des fonctionnalités, des
            tarifs, des avis utilisateurs et des performances réelles.
          </li>
          <li>
            Nous indiquons toujours lorsqu&apos;un lien est un lien
            d&apos;affiliation.
          </li>
          <li>
            Nous incluons des outils sans programme d&apos;affiliation
            lorsqu&apos;ils méritent de figurer dans le comparatif.
          </li>
        </ul>
        <p>
          Ces revenus nous aident à maintenir le site en ligne, à financer nos
          outils de recherche et à continuer de produire des comparatifs de
          qualité et impartiaux. Merci de soutenir notre travail.
        </p>
      </div>
    </div>
  );
}
