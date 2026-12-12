import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/lib/hreflang";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Divulgación de afiliados",
  description:
    "Divulgación de afiliados de HeadToHeadTools — cómo generamos ingresos y cómo afecta a nuestras recomendaciones.",
  alternates: getLocalizedAlternates("/disclosure", "es"),
  openGraph: {
    locale: "es_ES",
    title: "Divulgación de afiliados — HeadToHeadTools",
    description:
      "Divulgación de afiliados de HeadToHeadTools — cómo generamos ingresos y cómo afecta a nuestras recomendaciones.",
    siteName: "HeadToHeadTools",
  },
};

export default function EsDisclosurePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/es" className="hover:text-blue-600">
          Inicio
        </Link>{" "}
        /{" "}
        <Link href="/es/about" className="hover:text-blue-600">
          Sobre nosotros
        </Link>{" "}
        / Divulgación
      </nav>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Divulgación de afiliados
      </h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-600">
        <p>
          HeadToHeadTools.com es un sitio web independiente que ofrece
          comparativas lado a lado de productos de software para diversos
          sectores.
        </p>
        <p>
          Algunos de los enlaces en este sitio son enlaces de afiliados. Esto
          significa que si haces clic en un enlace y te registras en un producto,
          podemos recibir una comisión del proveedor de software sin ningún
          costo adicional para ti.
        </p>
        <p>
          <strong>Nuestro compromiso contigo:</strong>
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Las relaciones de afiliados nunca influyen en nuestras
            clasificaciones ni recomendaciones.
          </li>
          <li>
            Comparamos herramientas basándonos en funcionalidades, precios,
            reseñas de usuarios y rendimiento real.
          </li>
          <li>
            Siempre indicamos cuando un enlace es un enlace de afiliado.
          </li>
          <li>
            Incluimos herramientas sin programa de afiliados cuando merecen
            estar en la comparativa.
          </li>
        </ul>
        <p>
          Estos ingresos nos ayudan a mantener el sitio en funcionamiento,
          financiar nuestras herramientas de investigación y seguir produciendo
          comparativas de alta calidad e imparciales. Gracias por apoyar nuestro
          trabajo.
        </p>
      </div>
    </div>
  );
}
