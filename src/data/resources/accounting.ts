import type { ResourceSector } from "@/lib/resources";

const accounting: ResourceSector = {
  sector: "accounting",
  icon: "💰",
  names: {
    en: "Accounting & Bookkeeping",
    fr: "Comptabilite & Experts-Comptables",
    es: "Contabilidad & Contadores",
    pt: "Contabilidade & Contadores",
    de: "Buchhaltung & Steuerberater",
  },
  taglines: {
    en: "AI tools, accounting software comparisons, and resources for accountants and bookkeepers",
    fr: "Outils IA, comparatifs logiciels comptables et ressources pour comptables et experts-comptables",
    es: "Herramientas IA, comparativas de software contable y recursos para contadores",
    pt: "Ferramentas IA, comparativos de software contabil e recursos para contadores",
    de: "KI-Tools, Buchhaltungssoftware-Vergleiche und Ressourcen fuer Buchhalter und Steuerberater",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Accountants: The Practical Guide to Transform Your Practice with AI",
        fr: "IA Express — Comptables & Experts-Comptables : Guide Pratique pour Transformer Votre Cabinet avec l'IA",
        es: "IA Express — Contadores: La Guia Practica para Transformar Tu Despacho con IA",
        pt: "IA Express — Contadores: O Guia Pratico para Transformar Seu Escritorio com IA",
        de: "KI Express — Buchhalter: Der Praktische Leitfaden zur Transformation Ihrer Kanzlei mit KI",
      },
      asin: "B0HJP29GHG",
      asinPaperback: "B0HJWTR1BN",
      asinByLocale: {
        fr: { kindle: "B0HJP29GHG", paperback: "B0HJWTR1BN" },
      },
      coverImage: {
        fr: "/images/resources/comptables-experts-comptables-cover-fr.jpg",
      },
      status: "active",
      format: "Kindle + Paperback",
      availableLocales: ["fr"],
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: 10 AI Tools Every Accountant Should Use in 2027",
      fr: "Gratuit : 10 outils IA indispensables pour les comptables et experts-comptables",
      es: "Gratis: 10 herramientas IA que todo contador deberia usar en 2027",
      pt: "Gratis: 10 ferramentas IA que todo contador deveria usar em 2027",
      de: "Kostenlos: 10 KI-Tools die jeder Buchhalter 2027 nutzen sollte",
    },
    downloadUrl: {
      fr: "/downloads/10-Outils-IA-Comptables-Experts-Comptables-2027.pdf",
    },
    status: "active",
    availableLocales: ["fr"],
  },
  videos: [
    {
      title: {
        en: "QuickBooks vs FreshBooks — Best Accounting Software?",
        fr: "QuickBooks vs FreshBooks — Meilleur logiciel comptable ?",
        es: "QuickBooks vs FreshBooks — Mejor software contable?",
        pt: "QuickBooks vs FreshBooks — Melhor software contabil?",
        de: "QuickBooks vs FreshBooks — Beste Buchhaltungssoftware?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "quickbooks-vs-freshbooks",
    "quickbooks-vs-sage",
    "xero-vs-wave",
    "zoho-books-vs-freshbooks",
    "best-accounting-software-2027",
    "freshbooks-vs-quickbooks",
    "quickbooks-vs-xero",
    "wave-vs-zoho-books",
    "best-accounting-software",
  ],
};

export default accounting;
