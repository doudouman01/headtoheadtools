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
}: {
  sector: Sector;
  articles?: Article[];
}) {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const filteredArticles = activeTool
    ? getArticlesForTool(activeTool, articles)
    : articles;

  return (
    <>
      {/* Hero */}
      <section className={`py-16 px-4 ${sector.color} border-b`}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-5xl mb-4 block">{sector.icon}</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Best Software for {sector.name}
          </h1>
          <p className="mt-3 text-lg opacity-80 max-w-2xl mx-auto">
            {sector.description}
          </p>
        </div>
      </section>

      {/* Tools overview */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Tools We Compare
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
            ? `Showing articles about ${activeTool}. `
            : "Click a tool to filter articles. "}
          {activeTool && (
            <button onClick={() => setActiveTool(null)} className="text-blue-500 hover:underline">
              Show all
            </button>
          )}
          <span className="text-gray-300 ml-1">Gray tools = coming soon.</span>
        </p>
      </section>

      {/* Articles */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          {activeTool ? `${activeTool} Comparisons` : "All Comparisons & Reviews"}
        </h2>
        {filteredArticles.length > 0 ? (
          <div className="grid gap-4">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/${sector.slug}/${article.slug}`}
                className="block p-5 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all"
              >
                <span className="text-xs font-medium text-blue-600">
                  {typeLabels[article.type]}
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
            <p className="text-gray-400 text-lg">🚧 Coming Soon</p>
            <p className="text-gray-400 text-sm mt-1">
              In-depth comparisons for {sector.name} are on the way.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
