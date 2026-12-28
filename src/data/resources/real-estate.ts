import type { ResourceSector } from "@/lib/resources";

const realEstate: ResourceSector = {
  sector: "real-estate",
  icon: "🏠",
  names: {
    en: "Real Estate Agents",
    fr: "Agents Immobiliers",
    es: "Agentes Inmobiliarios",
    pt: "Corretores de Imoveis",
    de: "Immobilienmakler",
  },
  taglines: {
    en: "AI tools, CRM comparisons, and resources for real estate professionals",
    fr: "Outils IA, comparatifs CRM et ressources pour les professionnels de l'immobilier",
    es: "Herramientas IA, comparativas de CRM y recursos para profesionales inmobiliarios",
    pt: "Ferramentas IA, comparativos de CRM e recursos para profissionais imobiliarios",
    de: "KI-Tools, CRM-Vergleiche und Ressourcen fuer Immobilienprofis",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Real Estate Agents: The Practical Guide to Transform Your Business with AI",
        fr: "IA Express — Agents Immobiliers : Le Guide Pratique pour Transformer Votre Activite avec l'IA",
        es: "IA Express — Agentes Inmobiliarios: La Guia Practica para Transformar Tu Negocio con IA",
        pt: "IA Express — Corretores de Imoveis: O Guia Pratico para Transformar Seu Negocio com IA",
        de: "KI Express — Immobilienmakler: Der Praktische Leitfaden zur Transformation Ihres Geschaefts mit KI",
      },
      asin: "B0GY1LMFQM",
      asinPaperback: "B0HQD3BD82",
      asinByLocale: {
        fr: { kindle: "B0HJDN4Y2Q", paperback: "B0HJFD4569" },
      },
      status: "active",
      availableLocales: ["en", "fr"],
      coverImage: {
        en: "/images/resources/real-estate-agents-cover.png",
        fr: "/images/resources/ia-express-agents-immobiliers-cover-fr.jpg",
      },
      format: "Kindle + Paperback",
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: AI Toolkit for Real Estate Agents",
      fr: "Gratuit : Boite a outils IA pour agents immobiliers",
      es: "Gratis: Kit de herramientas IA para agentes inmobiliarios",
      pt: "Gratis: Kit de ferramentas IA para corretores de imoveis",
      de: "Kostenlos: KI-Toolkit fuer Immobilienmakler",
    },
    status: "active",
    availableLocales: ["en", "fr"],
    downloadUrl: {
      en: "/downloads/10-AI-Tools-Every-Real-Estate-Agent-Should-Use-2027.pdf",
      fr: "/downloads/10-Outils-IA-Agents-Immobiliers-2027.pdf",
    },
    guideName: {
      en: "10 AI Tools Every Real Estate Agent Should Use in 2027",
      fr: "10 outils IA que chaque agent immobilier devrait utiliser en 2027",
      es: "10 herramientas IA que todo agente inmobiliario deberia usar en 2027",
      pt: "10 ferramentas IA que todo corretor de imoveis deveria usar em 2027",
      de: "10 KI-Tools die jeder Immobilienmakler 2027 nutzen sollte",
    },
  },
  videos: [
    {
      title: {
        en: "Follow Up Boss vs kvCORE — Best Real Estate CRM?",
        fr: "Follow Up Boss vs kvCORE — Meilleur CRM immobilier ?",
        es: "Follow Up Boss vs kvCORE — Mejor CRM inmobiliario?",
        pt: "Follow Up Boss vs kvCORE — Melhor CRM imobiliario?",
        de: "Follow Up Boss vs kvCORE — Bestes Immobilien-CRM?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "follow-up-boss-vs-kvcore",
    "chime-vs-sierra-interactive",
    "follow-up-boss-vs-wise-agent",
    "buildium-vs-appfolio",
    "carrot-vs-agentfire",
    "placester-vs-real-geeks",
    "sellsy-vs-pipedrive-immobilier",
    "monday-crm-vs-hubspot-immobilier",
    "meilleurs-logiciels-immobiliers-france-2027",
    "hektor-vs-modelo",
    "hektor-vs-apimo",
    "best-real-estate-crm",
    "best-real-estate-software-2027",
  ],
};

export default realEstate;
