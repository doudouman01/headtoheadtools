import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/lib/hreflang";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description:
    "Conoce HeadToHeadTools — quiénes somos y por qué creamos comparativas SaaS honestas para profesionales.",
  alternates: getLocalizedAlternates("/about", "es"),
  openGraph: {
    locale: "es_ES",
    title: "Sobre nosotros — HeadToHeadTools",
    description:
      "Conoce HeadToHeadTools — quiénes somos y por qué creamos comparativas SaaS honestas para profesionales.",
    siteName: "HeadToHeadTools",
  },
};

export default function EsAboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/es" className="hover:text-blue-600">
          Inicio
        </Link>{" "}
        / Sobre nosotros
      </nav>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Sobre HeadToHeadTools
      </h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-600">
        <p>
          HeadToHeadTools nació de una frustración. Cada vez que necesitábamos
          elegir una herramienta de software para un negocio específico, los
          primeros resultados de Google eran listas patrocinadas, resúmenes
          genéricos o artículos de blog que claramente no habían probado los
          productos.
        </p>
        <p>
          Decidimos hacerlo de otra manera. Cada comparativa en este sitio está
          construida en torno a un sector específico y un caso de uso concreto.
          No comparamos &laquo;los 50 mejores CRM&raquo; — comparamos los 5 CRM
          que realmente importan para terapeutas, o los 7 sistemas de punto de
          venta entre los que los dueños de restaurantes realmente están
          eligiendo.
        </p>
        <p>
          Nuestra metodología es directa: investigamos funcionalidades, precios,
          reseñas de usuarios y requisitos específicos del sector. Organizamos
          todo en comparativas claras y honestas — incluyendo las desventajas de
          cada herramienta — para que puedas tomar una decisión informada en
          minutos, no en horas.
        </p>
        <p>
          <strong>Nuestro compromiso:</strong> nunca posicionaremos una
          herramienta más arriba porque pague más. Si una herramienta es la
          mejor opción para tu caso de uso, irá a la cabeza — tenga o no un
          programa de afiliados.
        </p>
      </div>
    </div>
  );
}
