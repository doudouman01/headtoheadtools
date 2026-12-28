import type { ResourceSector } from "@/lib/resources";

const accounting: ResourceSector = {
  sector: "accounting",
  icon: "💰",
  names: {
    en: "Accounting & Financial Advisors",
    fr: "Comptabilite & Conseillers Financiers",
    es: "Contabilidad & Asesores Financieros",
    pt: "Contabilidade & Consultores Financeiros",
    de: "Buchhaltung & Finanzberater",
  },
  taglines: {
    en: "AI tools, accounting software comparisons, and resources for financial professionals",
    fr: "Outils IA, comparatifs logiciels comptables et ressources pour les professionnels financiers",
    es: "Herramientas IA, comparativas de software contable y recursos para profesionales financieros",
    pt: "Ferramentas IA, comparativos de software contabil e recursos para profissionais financeiros",
    de: "KI-Tools, Buchhaltungssoftware-Vergleiche und Ressourcen fuer Finanzprofis",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI for Financial Advisors: The Practical Guide to Transform Your Practice with AI",
        fr: "IA pour Conseillers Financiers : Le Guide Pratique pour Transformer Votre Cabinet avec l'IA",
        es: "IA para Asesores Financieros: La Guia Practica para Transformar Tu Despacho con IA",
        pt: "IA para Consultores Financeiros: O Guia Pratico para Transformar Seu Escritorio com IA",
        de: "KI fuer Finanzberater: Der Praktische Leitfaden zur Transformation Ihrer Praxis mit KI",
      },
      asin: "B0HNNXQQ5Y",
      asinPaperback: "B0HNJ5SRJS",
      coverImage: "/images/resources/financial-advisors-cover.png",
      status: "active",
      format: "Kindle + Paperback",
      availableLocales: ["en"],
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: AI Toolkit for Accountants & Financial Advisors",
      fr: "Gratuit : Boite a outils IA pour comptables et conseillers financiers",
      es: "Gratis: Kit de herramientas IA para contadores y asesores financieros",
      pt: "Gratis: Kit de ferramentas IA para contadores e consultores financeiros",
      de: "Kostenlos: KI-Toolkit fuer Buchhalter und Finanzberater",
    },
    downloadUrl: "/downloads/10-AI-Tools-Every-Financial-Advisor-Should-Use-2027.pdf",
    status: "active",
    availableLocales: ["en"],
  },
  videos: [
    {
      title: {
        en: "FreshBooks vs QuickBooks — Best Accounting Software?",
        fr: "FreshBooks vs QuickBooks — Meilleur logiciel comptable ?",
        es: "FreshBooks vs QuickBooks — Mejor software contable?",
        pt: "FreshBooks vs QuickBooks — Melhor software contabil?",
        de: "FreshBooks vs QuickBooks — Beste Buchhaltungssoftware?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "freshbooks-vs-quickbooks",
    "quickbooks-vs-xero",
    "wave-vs-zoho-books",
    "best-accounting-software",
  ],
};

export default accounting;
