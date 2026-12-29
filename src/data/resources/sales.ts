import type { ResourceSector } from "@/lib/resources";

const sales: ResourceSector = {
  sector: "sales",
  icon: "📈",
  names: {
    en: "Sales Teams",
    fr: "Équipes Commerciales",
    es: "Equipos de Ventas",
    pt: "Équipes de Vendas",
    de: "Vertriebsteams",
  },
  taglines: {
    en: "AI tools, CRM comparisons, and resources for sales professionals",
    fr: "Outils IA, comparatifs CRM et ressources pour les professionnels de la vente",
    es: "Herramientas IA, comparativas de CRM y recursos para profesionales de ventas",
    pt: "Ferramentas IA, comparativos de CRM e recursos para profissionais de vendas",
    de: "KI-Tools, CRM-Vergleiche und Ressourcen für Vertriebsprofis",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Sales Teams: The Practical Guide to Transform Your Sales with AI",
        fr: "IA Express — Équipes Commerciales : Le Guide Pratique pour Transformer Vos Ventes avec l'IA",
        es: "IA Express — Equipos de Ventas: La Guía Práctica para Transformar Tus Ventas con IA",
        pt: "IA Express — Équipes de Vendas: O Guía Prático para Transformar Suas Vendas com IA",
        de: "KI Express — Vertriebsteams: Der Praktische Leitfaden zur Transformation Ihres Vertriebs mit KI",
      },
      asin: "",
      availableLocales: [],
      status: "coming-soon",
      format: "Kindle + Paperback",
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: AI Toolkit for Sales Teams",
      fr: "Gratuit : Boite a outils IA pour les équipes commerciales",
      es: "Grátis: Kit de herramientas IA para equipos de ventas",
      pt: "Grátis: Kit de ferramentas IA para équipes de vendas",
      de: "Kostenlos: KI-Toolkit für Vertriebsteams",
    },
    status: "coming-soon",
  },
  videos: [],
  relatedArticles: [],
};

export default sales;
