"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const notFoundLabels = {
  en: {
    title: "Page Not Found",
    description: "The page you're looking for doesn't exist.",
    browseAll: "Browse All Comparisons",
    aboutUs: "About Us",
  },
  fr: {
    title: "Page Non Trouvée",
    description: "La page que vous recherchez n'existe pas.",
    browseAll: "Voir Tous les Comparatifs",
    aboutUs: "À propos",
  },
  es: {
    title: "Página No Encontrada",
    description: "La página que buscas no existe.",
    browseAll: "Ver Todas las Comparativas",
    aboutUs: "Acerca de",
  },
  pt: {
    title: "Página Não Encontrada",
    description: "A página que você procura não existe.",
    browseAll: "Ver Todos os Comparativos",
    aboutUs: "Sobre Nós",
  },
  de: {
    title: "Seite Nicht Gefunden",
    description: "Die Seite, die Sie suchen, existiert nicht.",
    browseAll: "Alle Vergleiche Ansehen",
    aboutUs: "Über uns",
  },
} as const;

type Locale = keyof typeof notFoundLabels;

export default function NotFound() {
  const pathname = usePathname();
  const locale: Locale = pathname.startsWith("/fr") ? "fr" : pathname.startsWith("/es") ? "es" : pathname.startsWith("/pt") ? "pt" : pathname.startsWith("/de") ? "de" : "en";
  const prefix = locale === "en" ? "" : `/${locale}`;
  const t = notFoundLabels[locale];

  return (
    <main className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="text-6xl font-bold text-gray-300 dark:text-gray-700 mb-4">
          404
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
          {t.title}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {t.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={`${prefix}/`}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            {t.browseAll}
          </Link>
          <Link
            href={`${prefix}/about`}
            className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
          >
            {t.aboutUs}
          </Link>
        </div>
      </div>
    </main>
  );
}
