import type { ResourceSector } from "@/lib/resources";

const sales: ResourceSector = {
  sector: "sales",
  icon: "📈",
  names: {
    en: "Sales Teams",
    fr: "Equipes Commerciales",
    es: "Equipos de Ventas",
    pt: "Equipes de Vendas",
    de: "Vertriebsteams",
  },
  taglines: {
    en: "AI tools, CRM comparisons, and resources for sales professionals",
    fr: "Outils IA, comparatifs CRM et ressources pour les professionnels de la vente",
    es: "Herramientas IA, comparativas de CRM y recursos para profesionales de ventas",
    pt: "Ferramentas IA, comparativos de CRM e recursos para profissionais de vendas",
    de: "KI-Tools, CRM-Vergleiche und Ressourcen fuer Vertriebsprofis",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Sales Teams: The Practical Guide to Transform Your Sales with AI",
        fr: "IA Express — Equipes Commerciales : Le Guide Pratique pour Transformer Vos Ventes avec l'IA",
        es: "IA Express — Equipos de Ventas: La Guia Practica para Transformar Tus Ventas con IA",
        pt: "IA Express — Equipes de Vendas: O Guia Pratico para Transformar Suas Vendas com IA",
        de: "KI Express — Vertriebsteams: Der Praktische Leitfaden zur Transformation Ihres Vertriebs mit KI",
      },
      asin: "",
      status: "coming-soon",
      format: "Kindle + Paperback",
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: AI Toolkit for Sales Teams",
      fr: "Gratuit : Boite a outils IA pour les equipes commerciales",
      es: "Gratis: Kit de herramientas IA para equipos de ventas",
      pt: "Gratis: Kit de ferramentas IA para equipes de vendas",
      de: "Kostenlos: KI-Toolkit fuer Vertriebsteams",
    },
    status: "coming-soon",
  },
  videos: [],
  relatedArticles: [],
};

export default sales;
