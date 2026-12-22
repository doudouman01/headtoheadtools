"use client";

import { useState } from "react";
import Link from "next/link";
import type { Sector } from "@/lib/sectors";

interface Article {
  slug: string;
  title: string;
  excerpt: string;
  type: "comparison" | "best-of" | "review" | "alternatives" | "pricing";
}

const typeLabels: Record<Article["type"], string> = {
  comparison: "⚔️ Comparison",
  "best-of": "🏆 Best Of",
  review: "📝 Review",
  alternatives: "🔄 Alternatives",
  pricing: "💰 Pricing",
};

const typeLabelsLocalized: Record<string, Record<Article["type"], string>> = {
  en: typeLabels,
  fr: {
    comparison: "⚔️ Comparatif",
    "best-of": "🏆 Meilleurs",
    review: "📝 Avis",
    alternatives: "🔄 Alternatives",
    pricing: "💰 Tarifs",
  },
  es: {
    comparison: "⚔️ Comparativa",
    "best-of": "🏆 Mejores",
    review: "📝 Reseña",
    alternatives: "🔄 Alternativas",
    pricing: "💰 Precios",
  },
  pt: {
    comparison: "⚔️ Comparativo",
    "best-of": "🏆 Melhores",
    review: "📝 Análise",
    alternatives: "🔄 Alternativas",
    pricing: "💰 Preços",
  },
  de: {
    comparison: "⚔️ Vergleich",
    "best-of": "🏆 Beste",
    review: "📝 Bewertung",
    alternatives: "🔄 Alternativen",
    pricing: "💰 Preise",
  },
};

const uiStrings: Record<string, {
  bestSoftware: string;
  toolsWeCompare: string;
  showingArticles: string;
  clickToFilter: string;
  showAll: string;
  comingSoon: string;
  grayTools: string;
  allComparisons: string;
  comparisons: string;
  comingSoonDetail: string;
  areOnTheWay: string;
}> = {
  en: {
    bestSoftware: "Best Software for",
    toolsWeCompare: "Tools We Compare",
    showingArticles: "Showing articles about",
    clickToFilter: "Click a tool to filter articles.",
    showAll: "Show all",
    comingSoon: "Coming Soon",
    grayTools: "Gray tools = coming soon.",
    allComparisons: "All Comparisons & Reviews",
    comparisons: "Comparisons",
    comingSoonDetail: "In-depth comparisons for",
    areOnTheWay: "are on the way.",
  },
  fr: {
    bestSoftware: "Meilleur Logiciel pour",
    toolsWeCompare: "Outils Comparés",
    showingArticles: "Articles sur",
    clickToFilter: "Cliquez sur un outil pour filtrer.",
    showAll: "Tout afficher",
    comingSoon: "Bientôt Disponible",
    grayTools: "Outils grisés = bientôt disponibles.",
    allComparisons: "Tous les Comparatifs et Avis",
    comparisons: "Comparatifs",
    comingSoonDetail: "Des comparatifs détaillés pour",
    areOnTheWay: "arrivent bientôt.",
  },
  es: {
    bestSoftware: "Mejor Software para",
    toolsWeCompare: "Herramientas Comparadas",
    showingArticles: "Mostrando artículos sobre",
    clickToFilter: "Haz clic en una herramienta para filtrar.",
    showAll: "Mostrar todo",
    comingSoon: "Próximamente",
    grayTools: "Herramientas grises = próximamente.",
    allComparisons: "Todas las Comparativas y Reseñas",
    comparisons: "Comparativas",
    comingSoonDetail: "Comparativas detalladas de",
    areOnTheWay: "están en camino.",
  },
  pt: {
    bestSoftware: "Melhor Software para",
    toolsWeCompare: "Ferramentas Comparadas",
    showingArticles: "Mostrando artigos sobre",
    clickToFilter: "Clique em uma ferramenta para filtrar.",
    showAll: "Mostrar tudo",
    comingSoon: "Em Breve",
    grayTools: "Ferramentas cinzas = em breve.",
    allComparisons: "Todos os Comparativos e Análises",
    comparisons: "Comparativos",
    comingSoonDetail: "Comparativos detalhados para",
    areOnTheWay: "estão a caminho.",
  },
  de: {
    bestSoftware: "Beste Software für",
    toolsWeCompare: "Verglichene Tools",
    showingArticles: "Artikel über",
    clickToFilter: "Klicken Sie auf ein Tool zum Filtern.",
    showAll: "Alle anzeigen",
    comingSoon: "Demnächst Verfügbar",
    grayTools: "Graue Tools = demnächst verfügbar.",
    allComparisons: "Alle Vergleiche und Bewertungen",
    comparisons: "Vergleiche",
    comingSoonDetail: "Ausführliche Vergleiche für",
    areOnTheWay: "sind in Arbeit.",
  },
};

function toolMatchesArticle(tool: string, article: Article): boolean {
  const toolLower = tool.toLowerCase().replace(/[^a-z0-9]/g, "");
  const slugParts = article.slug.toLowerCase().replace(/[^a-z0-9-]/g, "").split("-vs-");
  return slugParts.some((part) => {
    const partClean = part.replace(/-/g, "");
    return partClean.includes(toolLower) || toolLower.includes(partClean);
  });
}

function getArticlesForTool(tool: string, articles: Article[]): Article[] {
  return articles.filter((a) => toolMatchesArticle(tool, a));
}

export default function SectorHub({
  sector,
  articles = [],
  locale = "en",
}: {
  sector: Sector;
  articles?: Article[];
  locale?: string;
}) {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const filteredArticles = activeTool
    ? getArticlesForTool(activeTool, articles)
    : articles;

  const labels = uiStrings[locale] || uiStrings.en;
  const localizedTypeLabels = typeLabelsLocalized[locale] || typeLabels;
  const prefix = locale === "en" ? "" : `/${locale}`;

  return (
    <>
      {/* Hero */}
      <section className={`py-16 px-4 ${sector.color} border-b`}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-5xl mb-4 block">{sector.icon}</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {labels.bestSoftware} {sector.name}
          </h1>
          <p className="mt-3 text-lg opacity-80 max-w-2xl mx-auto">
            {sector.description}
          </p>
        </div>
      </section>

      {/* Tools overview */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {labels.toolsWeCompare}
        </h2>
        <div className="flex flex-wrap gap-2">
          {sector.tools.map((tool) => {
            const matched = getArticlesForTool(tool, articles);
            const hasArticles = matched.length > 0;
            const isActive = activeTool === tool;

            if (hasArticles) {
              return (
                <button
                  key={tool}
                  onClick={() => setActiveTool(isActive ? null : tool)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                  }`}
                >
                  {tool}
                  {matched.length > 1 && (
                    <span className={`ml-1.5 text-xs ${isActive ? "text-blue-200" : "text-blue-400"}`}>
                      {matched.length}
                    </span>
                  )}
                </button>
              );
            }
            return (
              <span
                key={tool}
                className="px-3 py-1.5 bg-gray-100 text-gray-400 rounded-full text-sm font-medium"
              >
                {tool}
              </span>
            );
          })}
        </div>
        <p className="text-xs text-gray-400 mt-3">
          {activeTool
            ? `${labels.showingArticles} ${activeTool}. `
            : `${labels.clickToFilter} `}
          {activeTool && (
            <button onClick={() => setActiveTool(null)} className="text-blue-500 hover:underline">
              {labels.showAll}
            </button>
          )}
          <span className="text-gray-300 ml-1">{labels.grayTools}</span>
        </p>
      </section>

      {/* Articles */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          {activeTool ? `${activeTool} ${labels.comparisons}` : labels.allComparisons}
        </h2>
        {filteredArticles.length > 0 ? (
          <div className="grid gap-4">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`${prefix}/${sector.slug}/${article.slug}`}
                className="block p-5 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all"
              >
                <span className="text-xs font-medium text-blue-600">
                  {localizedTypeLabels[article.type]}
                </span>
                <h3 className="font-semibold text-gray-900 mt-1">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <p className="text-gray-400 text-lg">{labels.comingSoon}</p>
            <p className="text-gray-400 text-sm mt-1">
              {labels.comingSoonDetail} {sector.name} {labels.areOnTheWay}
            </p>
          </div>
        )}
      </section>

      {/* Pixpa recommendation — photographers + website-builders sectors */}
      {(sector.slug === 'photographers' || sector.slug === 'website-builders') && (
        <section className="py-8 px-4 max-w-5xl mx-auto">
          <div className="p-6 bg-indigo-50 border border-indigo-200 rounded-xl text-center">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {locale === 'fr' ? 'À découvrir aussi : Pixpa' :
               locale === 'de' ? 'Ebenfalls interessant: Pixpa' :
               locale === 'es' ? 'También interesante: Pixpa' :
               locale === 'pt' ? 'Também vale a pena: Pixpa' :
               'Also worth a look: Pixpa'}
            </h3>
            <p className="text-sm text-gray-700 mb-3">
              {locale === 'fr' ? 'Pixpa est un créateur de sites web pour photographes, artistes et designers, avec galeries clients et boutique en ligne intégrées.' :
               locale === 'de' ? 'Pixpa ist ein Website-Builder für Fotografen, Künstler und Designer mit Client-Galerien und integriertem Online-Shop.' :
               locale === 'es' ? 'Pixpa es un creador de sitios web para fotógrafos, artistas y diseñadores, con galerías de clientes y tienda en línea integrada.' :
               locale === 'pt' ? 'Pixpa é um criador de sites para fotógrafos, artistas e designers, com galerias de clientes e loja online integrada.' :
               'Pixpa is a portfolio website builder for photographers, artists and designers, with client galleries and an online store in one platform.'}
            </p>
            <a
              href="https://www.pixpa.com?via=xavier-86779e"
              target="_blank"
              rel="noopener sponsored"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              {locale === 'fr' ? 'Découvrir Pixpa →' :
               locale === 'de' ? 'Pixpa entdecken →' :
               locale === 'es' ? 'Descubrir Pixpa →' :
               locale === 'pt' ? 'Conhecer Pixpa →' :
               'Visit Pixpa →'}
            </a>
            <p className="text-xs text-gray-400 mt-2">
              {locale === 'fr' ? 'Lien d\'affiliation : nous pouvons recevoir une commission, sans frais pour vous.' :
               locale === 'de' ? 'Affiliate-Link: Wir erhalten ggf. eine Provision, für Sie ohne Mehrkosten.' :
               locale === 'es' ? 'Enlace de afiliado: podemos recibir una comisión sin coste adicional para ti.' :
               locale === 'pt' ? 'Link de afiliado: podemos receber uma comissão, sem custo extra para você.' :
               'Affiliate link: we may earn a commission at no extra cost to you.'}
            </p>
          </div>
        </section>
      )}
    </>
  );
}
