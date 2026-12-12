import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/lib/hreflang";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Divulgação de afiliados",
  description:
    "Divulgação de afiliados do HeadToHeadTools — como geramos receita e como isso afeta nossas recomendações.",
  alternates: getLocalizedAlternates("/disclosure", "pt"),
  openGraph: {
    locale: "pt_BR",
    title: "Divulgação de afiliados — HeadToHeadTools",
    description:
      "Divulgação de afiliados do HeadToHeadTools — como geramos receita e como isso afeta nossas recomendações.",
    siteName: "HeadToHeadTools",
  },
};

export default function PtDisclosurePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/pt" className="hover:text-blue-600">
          Início
        </Link>{" "}
        /{" "}
        <Link href="/pt/about" className="hover:text-blue-600">
          Sobre nós
        </Link>{" "}
        / Divulgação
      </nav>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Divulgação de afiliados
      </h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-600">
        <p>
          HeadToHeadTools.com é um site independente que oferece comparativos
          lado a lado de produtos de software para diversos setores.
        </p>
        <p>
          Alguns dos links neste site são links de afiliados. Isso significa que,
          se você clicar em um link e se cadastrar em um produto, podemos receber
          uma comissão do fornecedor de software sem nenhum custo adicional para
          você.
        </p>
        <p>
          <strong>Nosso compromisso com você:</strong>
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            As relações de afiliados nunca influenciam nossos rankings ou
            recomendações.
          </li>
          <li>
            Comparamos ferramentas com base em funcionalidades, preços,
            avaliações de usuários e desempenho real.
          </li>
          <li>
            Sempre informamos quando um link é um link de afiliado.
          </li>
          <li>
            Incluímos ferramentas sem programa de afiliados quando elas merecem
            estar no comparativo.
          </li>
        </ul>
        <p>
          Essa receita nos ajuda a manter o site no ar, financiar nossas
          ferramentas de pesquisa e continuar produzindo comparativos de alta
          qualidade e imparciais. Obrigado por apoiar nosso trabalho.
        </p>
      </div>
    </div>
  );
}
