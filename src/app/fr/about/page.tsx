import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/lib/hreflang";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À propos de nous",
  description:
    "Découvrez HeadToHeadTools — qui nous sommes et pourquoi nous créons des comparatifs SaaS honnêtes pour les professionnels.",
  alternates: getLocalizedAlternates("/about", "fr"),
  openGraph: {
    locale: "fr_FR",
    title: "À propos de nous — HeadToHeadTools",
    description:
      "Découvrez HeadToHeadTools — qui nous sommes et pourquoi nous créons des comparatifs SaaS honnêtes pour les professionnels.",
    siteName: "HeadToHeadTools",
  },
};

export default function FrAboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/fr" className="hover:text-blue-600">
          Accueil
        </Link>{" "}
        / À propos
      </nav>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        À propos de HeadToHeadTools
      </h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-600">
        <p>
          HeadToHeadTools est né d&apos;une frustration. Chaque fois que nous
          devions choisir un logiciel pour un secteur d&apos;activité précis,
          les premiers résultats sur Google étaient soit des listes sponsorisées,
          des classements génériques, ou des articles de blog qui n&apos;avaient
          visiblement pas testé les produits.
        </p>
        <p>
          Nous avons décidé de faire les choses différemment. Chaque comparatif
          sur ce site est construit autour d&apos;un secteur spécifique et
          d&apos;un cas d&apos;usage précis. Nous ne comparons pas &laquo; les
          50 meilleurs CRM &raquo; — nous comparons les 5 CRM qui comptent
          vraiment pour les thérapeutes, ou les 7 systèmes de caisse que les
          restaurateurs hésitent réellement à choisir.
        </p>
        <p>
          Notre méthodologie est simple : nous analysons les fonctionnalités, les
          tarifs, les avis utilisateurs et les exigences propres à chaque
          secteur. Nous organisons le tout en comparatifs clairs et honnêtes —
          y compris les inconvénients de chaque outil — pour que vous puissiez
          prendre une décision éclairée en quelques minutes, pas en plusieurs
          heures.
        </p>
        <p>
          <strong>Notre promesse :</strong> nous ne classerons jamais un outil
          plus haut parce qu&apos;il paie davantage. Si un outil est le mieux
          adapté à votre cas d&apos;usage, il sera en tête — qu&apos;il ait un
          programme d&apos;affiliation ou non.
        </p>
      </div>
    </div>
  );
}
