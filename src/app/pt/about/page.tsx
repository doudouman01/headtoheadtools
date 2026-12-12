import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/lib/hreflang";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "Conheça o HeadToHeadTools — quem somos e por que criamos comparativos SaaS honestos para profissionais.",
  alternates: getLocalizedAlternates("/about", "pt"),
  openGraph: {
    locale: "pt_BR",
    title: "Sobre nós — HeadToHeadTools",
    description:
      "Conheça o HeadToHeadTools — quem somos e por que criamos comparativos SaaS honestos para profissionais.",
    siteName: "HeadToHeadTools",
  },
};

export default function PtAboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/pt" className="hover:text-blue-600">
          Início
        </Link>{" "}
        / Sobre nós
      </nav>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Sobre o HeadToHeadTools
      </h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-600">
        <p>
          O HeadToHeadTools nasceu de uma frustração. Toda vez que precisávamos
          escolher uma ferramenta de software para um negócio específico, os
          primeiros resultados do Google eram listas patrocinadas, resumos
          genéricos ou posts de blog que claramente não tinham testado os
          produtos.
        </p>
        <p>
          Decidimos fazer diferente. Cada comparativo neste site é construído em
          torno de um setor específico e um caso de uso concreto. Não comparamos
          &ldquo;os 50 melhores CRMs&rdquo; — comparamos os 5 CRMs que
          realmente importam para terapeutas, ou os 7 sistemas de ponto de venda
          entre os quais donos de restaurantes realmente estão escolhendo.
        </p>
        <p>
          Nossa metodologia é direta: pesquisamos funcionalidades, preços,
          avaliações de usuários e requisitos específicos do setor. Organizamos
          tudo em comparativos claros e honestos — incluindo as desvantagens de
          cada ferramenta — para que você possa tomar uma decisão informada em
          minutos, não em horas.
        </p>
        <p>
          <strong>Nosso compromisso:</strong> nunca vamos posicionar uma
          ferramenta acima das outras porque ela paga mais. Se uma ferramenta é a
          melhor opção para o seu caso de uso, ela fica no topo — tenha ou não um
          programa de afiliados.
        </p>
      </div>
    </div>
  );
}
