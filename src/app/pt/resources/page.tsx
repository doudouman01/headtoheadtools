import type { Metadata } from "next";
import Link from "next/link";
import { getAllResourceSectors } from "@/lib/resources";
import { getLocalizedAlternates } from "@/lib/hreflang";
import dict from "@/lib/dictionaries/pt";

export const metadata: Metadata = {
  title: "Recursos — Ferramentas e Guias Essenciais por Setor | HeadToHeadTools",
  description: "Descubra as melhores ferramentas, guias IA e recursos gratuitos organizados por setor profissional.",
  alternates: getLocalizedAlternates("/resources", "pt"),
  openGraph: { locale: "pt_BR" },
};

export default function PtResourcesIndexPage() {
  const sectors = getAllResourceSectors();
  const t = dict.resources;

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 py-16 sm:py-20 px-4">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djJoLTJ2LTJoMnptMC00aDJ2MmgtMnYtMnptLTQgOHYtMmgydjJoLTJ6bTIgMHYyaC0ydi0yaDJ6bTItMnYyaC0ydi0yaDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
        <div className="max-w-4xl mx-auto text-center relative">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {t.title}
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">{t.browse_resources}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((s) => {
            const hasActiveBook = s.books.some((b) => b.status === "active");
            const isActive = hasActiveBook || s.relatedArticles.length > 0;
            return (
              <Link
                key={s.sector}
                href={`/pt/resources/${s.sector}`}
                className="flex items-start gap-4 p-6 rounded-xl border border-gray-200 bg-white hover:shadow-lg hover:border-blue-200 transition-all group relative"
              >
                {!isActive && (
                  <span className="absolute top-3 right-3 text-[10px] font-semibold uppercase tracking-wide bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                    Em breve
                  </span>
                )}
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {s.names["pt"] ?? s.names.en}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed line-clamp-2">
                    {s.taglines["pt"] ?? s.taglines.en}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
                    {s.relatedArticles.length > 0 && (
                      <span>{s.relatedArticles.length} comparacoes</span>
                    )}
                    {s.books.filter((b) => b.status === "active").length > 0 && (
                      <span>{s.books.filter((b) => b.status === "active").length} guia{s.books.filter((b) => b.status === "active").length > 1 ? "s" : ""}</span>
                    )}
                    {s.tools.length > 0 && (
                      <span>{s.tools.length} ferramentas</span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
