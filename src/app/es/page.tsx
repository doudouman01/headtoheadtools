import type { Metadata } from "next";
import { sectors, getSectorLocalized } from "@/lib/sectors";
import SectorCard from "@/components/SectorCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import Link from "next/link";
import { getLocalizedAlternates } from "@/lib/hreflang";
import es from "@/lib/dictionaries/es";

export const metadata: Metadata = {
  title: es.site.title,
  description: es.site.description,
  alternates: getLocalizedAlternates("/", "es"),
  openGraph: {
    locale: "es_ES",
    title: es.site.title,
    description: es.site.description,
    siteName: "HeadToHeadTools",
  },
};

export default function EsHomePage() {
  const localizedSectors = sectors.map((s) => getSectorLocalized(s.slug, "es")!);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 py-24 px-4">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djJoLTJ2LTJoMnptMC00aDJ2MmgtMnYtMnptLTQgOHYtMmgydjJoLTJ6bTIgMHYyaC0ydi0yaDJ6bTItMnYyaC0ydi0yaDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-blue-100 text-sm px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Confiado por profesionales en todo el mundo
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            {es.home.hero_title}
            <br />
            <span className="text-blue-200">{es.home.hero_title2}</span>
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            {es.home.hero_subtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#industries"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
            >
              {es.home.explore}
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <Link
              href="/es/about"
              className="inline-flex items-center justify-center px-6 py-3 text-white border border-white/30 font-medium rounded-lg hover:bg-white/10 transition-colors"
            >
              Cómo Comparamos
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-900">33</div>
            <div className="text-xs text-gray-500 mt-0.5">{es.home.stats_industries}</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">250+</div>
            <div className="text-xs text-gray-500 mt-0.5">{es.home.stats_tools}</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">100%</div>
            <div className="text-xs text-gray-500 mt-0.5">Independiente</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">Gratis</div>
            <div className="text-xs text-gray-500 mt-0.5">Siempre</div>
          </div>
        </div>
      </section>

      {/* Sector Grid */}
      <section id="industries" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            {es.home.sectors_title}
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            {es.home.sectors_subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {localizedSectors.map((sector) => (
            <SectorCard key={sector.slug} sector={sector} locale="es" />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            Cómo Comparamos
          </h2>
          <p className="text-gray-500 text-center mb-14 max-w-lg mx-auto">
            Un proceso simple y honesto — sin atajos, sin posiciones pagadas.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-5 text-xl font-bold shadow-lg shadow-blue-200">
                1
              </div>
              <h3 className="font-bold text-lg mb-2">Investigación Profunda</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Analizamos funciones, precios, reseñas y comentarios reales de
                usuarios para cada herramienta de la categoría.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-5 text-xl font-bold shadow-lg shadow-blue-200">
                2
              </div>
              <h3 className="font-bold text-lg mb-2">Comparación Cara a Cara</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Lado a lado en lo que realmente importa: precios, facilidad de uso,
                integraciones y las funciones clave para tu industria.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-5 text-xl font-bold shadow-lg shadow-blue-200">
                3
              </div>
              <h3 className="font-bold text-lg mb-2">Tú Eliges al Ganador</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Recomendaciones claras por caso de uso. Te decimos para quién es
                mejor cada herramienta — y quién debería evitarla.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <NewsletterSignup locale="es" />
        </div>
      </section>

      {/* Trust / Disclosure */}
      <section className="border-t border-gray-100 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 py-10 text-center">
          <h3 className="font-semibold text-gray-700 text-sm mb-2">
            Transparencia Ante Todo
          </h3>
          <p className="text-gray-400 text-xs leading-relaxed">
            Algunos enlaces de este sitio son enlaces de afiliados — podemos ganar
            una pequeña comisión si te registras, sin costo adicional para ti. Esto
            nunca influye en nuestras clasificaciones. Incluimos herramientas sin
            programas de afiliados cuando lo merecen.{" "}
            <Link href="/es/disclosure" className="underline hover:text-gray-600">
              Lee nuestra divulgación completa.
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
