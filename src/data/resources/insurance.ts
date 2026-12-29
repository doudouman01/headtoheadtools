import type { ResourceSector } from "@/lib/resources";

const insurance: ResourceSector = {
  sector: "insurance",
  icon: "🛡️",
  names: {
    en: "Insurance Agents",
    fr: "Agents d'Assurance",
    es: "Agentes de Seguros",
    pt: "Corretores de Seguros",
    de: "Versicherungsmakler",
  },
  taglines: {
    en: "AI tools, CRM comparisons, and resources for insurance professionals",
    fr: "Outils IA, comparatifs CRM et ressources pour les professionnels de l'assurance",
    es: "Herramientas IA, comparativas de CRM y recursos para profesionales de seguros",
    pt: "Ferramentas IA, comparativos de CRM e recursos para profissionais de seguros",
    de: "KI-Tools, CRM-Vergleiche und Ressourcen für Versicherungsprofis",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Insurance Agents: The Practical Guide to Transform Your Insurance Business with AI",
        fr: "IA Express — Agents d'Assurance : Le Guide Pratique pour Transformer Votre Activité d'Assurance avec l'IA",
        es: "IA Express — Agentes de Seguros: La Guía Práctica para Transformar Tu Negócio de Seguros con IA",
        pt: "IA Express — Corretores de Seguros: O Guía Prático para Transformar Seu Negócio de Seguros com IA",
        de: "KI Express — Versicherungsmakler: Der Praktische Leitfaden zur Transformation Ihres Versicherungsgeschaefts mit KI",
      },
      asin: "",
      availableLocales: [],
      status: "coming-soon",
      format: "Kindle + Paperback",
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: AI Toolkit for Insurance Agents",
      fr: "Gratuit : Boite a outils IA pour agents d'assurance",
      es: "Grátis: Kit de herramientas IA para agentes de seguros",
      pt: "Grátis: Kit de ferramentas IA para corretores de seguros",
      de: "Kostenlos: KI-Toolkit für Versicherungsmakler",
    },
    status: "coming-soon",
  },
  videos: [],
  relatedArticles: [],
};

export default insurance;
