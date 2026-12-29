import type { ResourceSector } from "@/lib/resources";

const financialAdvisors: ResourceSector = {
  sector: "financial-advisors",
  icon: "📊",
  names: {
    en: "Financial Advisors",
    fr: "Conseillers Financiers",
    es: "Asesores Financieros",
    pt: "Consultores Financeiros",
    de: "Finanzberater",
  },
  taglines: {
    en: "AI tools, CRM comparisons, and resources for financial advisors and wealth managers",
    fr: "Outils IA, comparatifs CRM et ressources pour conseillers financiers et gestionnaires de patrimoine",
    es: "Herramientas IA, comparativas de CRM y recursos para asesores financieros y gestores de patrimônio",
    pt: "Ferramentas IA, comparativos de CRM e recursos para consultores financeiros e gestores de patrimônio",
    de: "KI-Tools, CRM-Vergleiche und Ressourcen für Finanzberater und Vermogensverwalter",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI for Financial Advisors: 66 Prompts, 5 Workflows, and a 7-Day Action Plan to Transform Your Practice",
        fr: "IA pour Conseillers Financiers : Le Guide Pratique pour Transformer Votre Cabinet",
        es: "IA para Asesores Financieros: La Guía Práctica para Transformar Tu Práctica",
        pt: "IA para Consultores Financeiros: O Guía Prático para Transformar Sua Prática",
        de: "KI für Finanzberater: Der Praktische Leitfaden zur Transformation Ihrer Praxis",
      },
      asin: "B0HNNXQQ5Y",
      asinPaperback: "B0HNJ5SRJS",
      asinByLocale: {
        en: { kindle: "B0HNNXQQ5Y", paperback: "B0HNJ5SRJS" },
      },
      status: "active",
      availableLocales: ["en"],
      coverImage: "/images/resources/financial-advisors-cover.png",
      format: "Kindle + Paperback",
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: 10 AI Tools Every Financial Advisor Should Use",
      fr: "Gratuit : 10 outils IA indispensables pour les conseillers financiers",
      es: "Grátis: 10 herramientas IA que todo asesor financiero deberia usar",
      pt: "Grátis: 10 ferramentas IA que todo consultor financeiro deveria usar",
      de: "Kostenlos: 10 KI-Tools die jeder Finanzberater nutzen sollte",
    },
    status: "active",
    availableLocales: ["en"],
    downloadUrl: "/downloads/10-AI-Tools-Every-Financial-Advisor-Should-Use-2027.pdf",
    guideName: {
      en: "10 AI Tools Every Financial Advisor Should Use in 2027",
      fr: "10 outils IA que chaque conseiller financier devrait utiliser en 2027",
      es: "10 herramientas IA que todo asesor financiero deberia usar en 2027",
      pt: "10 ferramentas IA que todo consultor financeiro deveria usar em 2027",
      de: "10 KI-Tools die jeder Finanzberater 2027 nutzen sollte",
    },
  },
  videos: [
    {
      title: {
        en: "Wealthbox vs Redtail — Best CRM for Financial Advisors?",
        fr: "Wealthbox vs Redtail — Meilleur CRM pour conseillers financiers ?",
        es: "Wealthbox vs Redtail — Mejor CRM para asesores financieros?",
        pt: "Wealthbox vs Redtail — Melhor CRM para consultores financeiros?",
        de: "Wealthbox vs Redtail — Bestes CRM für Finanzberater?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "wealthbox-vs-redtail",
    "monday-crm-vs-salesforce-financial-advisors",
    "hubspot-vs-zoho-crm-financial-advisors",
    "quickbooks-vs-freshbooks-financial-advisors",
    "best-financial-advisor-software-2027",
  ],
};

export default financialAdvisors;
