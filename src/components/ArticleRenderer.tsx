import Link from "next/link";
import ArticleSchema from "@/components/ArticleSchema";
import ArticleExtras from "@/components/ArticleExtras";
import type { ArticleContent } from "@/lib/article-content";

const BASE = "https://www.headtoheadtools.com";

const uiLabels = {
  fr: {
    headToHead: "Comparatif Face à Face",
    lastUpdated: "Dernière mise à jour :",
    minRead: "min de lecture",
    quickVerdict: "Verdict Rapide",
    chooseIf: "Choisissez {tool} si...",
    comparison: "Comparaison Côte à Côte",
    feature: "Fonctionnalité",
    ourVerdict: "Notre Verdict",
    ourRec: "Notre recommandation :",
    faq: "Questions Fréquentes",
    disclosure: "Cet article peut contenir des liens d’affiliation. Si vous vous inscrivez à un produit via l’un de nos liens, nous pouvons percevoir une commission sans frais supplémentaires pour vous. Cela n’influence ni nos classements ni nos recommandations.",
    readDisclosure: "Lire notre divulgation complète.",
    home: "Accueil",
  },
  es: {
    headToHead: "Comparativa Cara a Cara",
    lastUpdated: "Última actualización:",
    minRead: "min de lectura",
    quickVerdict: "Veredicto Rápido",
    chooseIf: "Elige {tool} si...",
    comparison: "Comparación Lado a Lado",
    feature: "Característica",
    ourVerdict: "Nuestro Veredicto",
    ourRec: "Nuestra recomendación:",
    faq: "Preguntas Frecuentes",
    disclosure: "Este artículo puede contener enlaces de afiliados. Si te registras en un producto a través de uno de nuestros enlaces, podemos ganar una comisión sin costo adicional para ti. Esto no influye en nuestras clasificaciones ni recomendaciones.",
    readDisclosure: "Lee nuestra divulgación completa.",
    home: "Inicio",
  },
  pt: {
    headToHead: "Comparativo Cara a Cara",
    lastUpdated: "Última atualização:",
    minRead: "min de leitura",
    quickVerdict: "Veredito Rápido",
    chooseIf: "Escolha {tool} se...",
    comparison: "Comparação Lado a Lado",
    feature: "Funcionalidade",
    ourVerdict: "Nosso Veredito",
    ourRec: "Nossa recomendação:",
    faq: "Perguntas Frequentes",
    disclosure: "Este artigo pode conter links de afiliados. Se você se inscrever em um produto através de um dos nossos links, podemos receber uma comissão sem custo adicional para você. Isso não influencia nossos rankings nem nossas recomendações.",
    readDisclosure: "Leia nossa divulgação completa.",
    home: "Início",
  },
  de: {
    headToHead: "Direktvergleich",
    lastUpdated: "Zuletzt aktualisiert:",
    minRead: "Min. Lesezeit",
    quickVerdict: "Schnellurteil",
    chooseIf: "Wählen Sie {tool} wenn...",
    comparison: "Vergleich Seite an Seite",
    feature: "Funktionen",
    ourVerdict: "Unser Urteil",
    ourRec: "Unsere Empfehlung:",
    faq: "Häufig Gestellte Fragen",
    disclosure: "Dieser Artikel kann Affiliate-Links enthalten. Wenn Sie sich über einen unserer Links für ein Produkt anmelden, erhalten wir möglicherweise eine Provision ohne zusätzliche Kosten für Sie. Dies beeinflusst weder unsere Rankings noch unsere Empfehlungen.",
    readDisclosure: "Lesen Sie unsere vollständige Affiliate-Offenlegung.",
    home: "Startseite",
  },
};

export default function ArticleRenderer({ content }: { content: ArticleContent }) {
  const locale = content.locale;
  const labels = uiLabels[locale];
  const prefix = `/${locale}`;
  const url = `${BASE}${prefix}/${content.sectorSlug}/${content.articleSlug}`;

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6">
      <ArticleSchema
        title={content.title}
        description={content.description}
        url={url}
        datePublished={content.date}
        dateModified={content.date}
      />

      {/* Breadcrumb */}
      <nav className="pt-6 pb-2 text-sm text-gray-400">
        <Link href={prefix} className="hover:text-blue-600">{labels.home}</Link>
        <span className="mx-2">/</span>
        <Link href={`${prefix}/${content.sectorSlug}`} className="hover:text-blue-600">{content.sectorName}</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-600">{content.shortTitle}</span>
      </nav>

      {/* Header */}
      <header className="py-8 border-b border-gray-100">
        <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4">
          ⚔️ {labels.headToHead}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
          {content.h1}
        </h1>
        <p className="mt-3 text-lg text-gray-500">{content.subtitle}</p>
        <div className="mt-4 flex items-center gap-4 text-xs text-gray-400">
          <span>{labels.lastUpdated} {content.date}</span>
          <span>·</span>
          <span>{content.readTime} {labels.minRead}</span>
        </div>
      </header>

      {/* Quick Verdict */}
      <section className="my-10 bg-blue-50 border border-blue-200 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-blue-900 mb-3">⚡ {labels.quickVerdict}</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {[content.verdict.toolA, content.verdict.toolB].map((tool, i) => (
            <div key={i} className="bg-white rounded-xl p-5 border border-blue-100">
              <div className="text-2xl mb-2">{tool.icon}</div>
              <h3 className="font-bold text-gray-900">{labels.chooseIf.replace("{tool}", tool.toolName)}</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-gray-600">
                {tool.reasons.map((r, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span> {r}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{labels.comparison}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left p-4 font-semibold text-gray-700 border-b-2 border-gray-200">{labels.feature}</th>
                <th className="text-center p-4 font-semibold text-gray-700 border-b-2 border-gray-200">{content.comparisonTable.toolAHeader}</th>
                <th className="text-center p-4 font-semibold text-gray-700 border-b-2 border-gray-200">{content.comparisonTable.toolBHeader}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {content.comparisonTable.rows.map((row, i) => (
                <tr key={i} className={i % 2 === 1 ? "bg-gray-50/50" : ""}>
                  <td className="p-4 font-medium text-gray-900">{row.feature}</td>
                  <td className={`p-4 text-center ${row.winner === "a" ? "text-green-700 font-medium" : ""}`}>{row.toolA}</td>
                  <td className={`p-4 text-center ${row.winner === "b" ? "text-green-700 font-medium" : ""}`}>{row.toolB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="my-10 space-y-10">
        {content.sections.map((section, i) => (
          <div key={i}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
            {section.paragraphs.map((p, j) => (
              <p key={j} className="text-gray-600 leading-relaxed mb-4">{p}</p>
            ))}
          </div>
        ))}

        {/* Who Should Pick What */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {locale === "fr" ? "Qui Devrait Choisir Quoi" : locale === "pt" ? "Quem Deve Escolher o Quê" : locale === "de" ? "Wer Sollte Was Wählen" : "Quién Debería Elegir Qué"}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[content.who.toolA, content.who.toolB].map((side, i) => (
              <div key={i} className={`${side.colorClass} rounded-xl p-5`}>
                <h3 className="font-bold text-gray-900 mb-3">{side.icon} {side.title}</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  {side.items.map((item, j) => (
                    <li key={j}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Verdict */}
      <section className="my-10 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl p-6 sm:p-8">
        <h2 className="text-xl font-bold mb-3">{labels.ourVerdict}</h2>
        <p className="text-gray-300 leading-relaxed mb-4">{content.finalVerdict.text}</p>
        <p className="text-gray-300 leading-relaxed">
          <strong className="text-white">{labels.ourRec}</strong> {content.finalVerdict.recommendation}
        </p>
      </section>

      {/* Promo Sections */}
      {content.promos?.map((promo, i) => (
        <section key={i} className={`my-10 ${promo.colorClass} rounded-2xl p-6 sm:p-8`}>
          <h2 className="text-lg font-bold mb-3">{promo.title}</h2>
          <p className="text-sm text-gray-600 mb-4" dangerouslySetInnerHTML={{ __html: promo.description }} />
          <div className="flex flex-wrap gap-3">
            {promo.links.map((link, j) => (
              <a
                key={j}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  link.primary
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-white text-indigo-700 border border-indigo-300 hover:bg-indigo-50"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      ))}

      {/* FAQ */}
      <section className="my-10 pb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{labels.faq}</h2>
        <div className="space-y-6">
          {content.faq.map((item, i) => (
            <div key={i}>
              <h3 className="font-semibold text-gray-900 mb-1">{item.question}</h3>
              <p className="text-sm text-gray-600">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Brevo FR capture — French pages only */}
      {locale === 'fr' && (
        <div
          style={{
            background: '#f0f4ff',
            border: '1px solid #c7d2fe',
            borderRadius: '10px',
            padding: '24px',
            marginTop: '32px',
            marginBottom: '24px',
            textAlign: 'center',
          }}
        >
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#1e3a5f', margin: '0 0 8px' }}>
            Recevez nos meilleures ressources gratuitement
          </h3>
          <p style={{ fontSize: '0.95rem', color: '#475569', margin: '0 0 16px', lineHeight: 1.5 }}>
            Guides pratiques, comparatifs exclusifs et conseils d&apos;experts — directement dans votre boîte mail.
          </p>
          <a
            href="https://5d1b5799.sibforms.com/serve/MUIFALYO0hxf3b0JmTRfNyWGWgz-IWdHkx4TlNwyaQTPb-FdIil0Ilpq9fSf6YUdXvVSTKT0bXeUKOfOwmU4UyKzmDr9fIVrS-6uxO94_of62yGwIzblsGy_KZ89gF7WAelDM4dJUrISC-5u8K63NOxjmLvDo27booQsYRGdWLWLTeGI7XRZEsalFRRvBv_orxSgOa6XaiOIcGtWRg=="
            target="_blank"
            rel="noopener"
            style={{
              display: 'inline-block',
              padding: '10px 28px',
              background: '#2563eb',
              color: '#fff',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '0.95rem',
            }}
          >
            S&apos;inscrire gratuitement →
          </a>
          <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: '12px 0 0', lineHeight: 1.4 }}>
            En vous inscrivant, vous acceptez de recevoir nos emails. Désinscription possible à tout moment.
          </p>
        </div>
      )}

      {/* Pixpa recommendation — gallery/portfolio/website articles + all website-builders */}
      {((content.sectorSlug === 'photographers' && ['best-photography-software', 'pixieset-vs-pic-time', 'pic-time-vs-shootproof', 'shootproof-vs-pixieset', 'cloudspot-vs-pic-time', 'pixellu-vs-pic-time', 'smugmug-vs-shootproof', 'pixpa-vs-squarespace', 'pixpa-vs-smugmug', 'pixpa-vs-pixieset'].includes(content.articleSlug)) || content.sectorSlug === 'website-builders') && (
        <section className="my-10 p-6 bg-indigo-50 border border-indigo-200 rounded-xl">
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
        </section>
      )}

      {/* Disclosure */}
      <ArticleExtras url={url} title={content.shortTitle} locale={locale} />
      <div className="border-t border-gray-100 py-6 mb-10">
        <p className="text-xs text-gray-400 leading-relaxed mb-2">
          <strong>Disclosure:</strong> {labels.disclosure}{" "}
          <Link href={`${prefix}/disclosure`} className="underline hover:text-gray-600">
            {labels.readDisclosure}
          </Link>
        </p>
        {content.articleSlug === "freshbooks-vs-wave" && (
          <p className="text-xs text-gray-400 leading-relaxed">
            <strong>{locale === 'fr' ? 'Note de transparence :' : locale === 'es' ? 'Nota de transparencia:' : locale === 'pt' ? 'Nota de transparência:' : locale === 'de' ? 'Transparenzhinweis:' : 'Transparency notice:'}</strong>{" "}
            <Link href="https://bill.toolcraftkit.com" className="underline hover:text-gray-600">BillKit</Link>
            {locale === 'fr' ? ', un outil de facturation simple mentionné dans les vidéos Tool Face-Off, est développé par le propriétaire de HeadToHeadTools. Ce comparatif utilise la même méthodologie de notation que tous nos articles.' :
             locale === 'es' ? ', una herramienta de facturación simple mencionada en los videos de Tool Face-Off, es desarrollada por el propietario de HeadToHeadTools. Esta comparativa usa la misma metodología de puntuación que todos nuestros artículos.' :
             locale === 'pt' ? ', uma ferramenta de faturamento simples mencionada nos vídeos do Tool Face-Off, é desenvolvida pelo proprietário do HeadToHeadTools. Esta comparação usa a mesma metodologia de pontuação de todos os nossos artigos.' :
             locale === 'de' ? ', ein einfaches Rechnungstool, das in Tool Face-Off-Videos erwähnt wird, wird vom Eigentümer von HeadToHeadTools entwickelt. Dieser Vergleich verwendet dieselbe Bewertungsmethodik wie alle unsere Artikel.' :
             ', a simple invoicing tool mentioned in Tool Face-Off videos, is developed by the owner of HeadToHeadTools. This comparison uses the same scoring methodology as all our articles.'}
          </p>
        )}
      </div>
    </article>
  );
}
