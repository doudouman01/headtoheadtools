import type { ResourceSector } from "@/lib/resources";

const hr: ResourceSector = {
  sector: "hr-payroll",
  icon: "👥",
  names: {
    en: "HR Professionals",
    fr: "Professionnels RH",
    es: "Profesionales de RRHH",
    pt: "Profissionais de RH",
    de: "HR-Fachleute",
  },
  taglines: {
    en: "AI tools, payroll comparisons, and resources for HR professionals",
    fr: "Outils IA, comparatifs paie et ressources pour les professionnels RH",
    es: "Herramientas IA, comparativas de nomina y recursos para profesionales de RRHH",
    pt: "Ferramentas IA, comparativos de folha de pagamento e recursos para profissionais de RH",
    de: "KI-Tools, Gehaltsabrechnungs-Vergleiche und Ressourcen fuer HR-Profis",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — HR Professionals: The Practical Guide to Transform Your HR with AI",
        fr: "IA Express — Professionnels RH : Le Guide Pratique pour Transformer Vos RH avec l'IA",
        es: "IA Express — Profesionales de RRHH: La Guia Practica para Transformar Tus RRHH con IA",
        pt: "IA Express — Profissionais de RH: O Guia Pratico para Transformar Seu RH com IA",
        de: "KI Express — HR-Profis: Der Praktische Leitfaden zur Transformation Ihrer HR mit KI",
      },
      asin: "B0HQYF99Q2",
      asinPaperback: "B0HRW2K2J8",
      status: "active",
      format: "Kindle + Paperback",
      availableLocales: ["en"],
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: AI Toolkit for HR Professionals",
      fr: "Gratuit : Boite a outils IA pour les professionnels RH",
      es: "Gratis: Kit de herramientas IA para profesionales de RRHH",
      pt: "Gratis: Kit de ferramentas IA para profissionais de RH",
      de: "Kostenlos: KI-Toolkit fuer HR-Profis",
    },
    status: "coming-soon",
  },
  videos: [
    {
      title: {
        en: "Gusto vs ADP — Best Payroll Software?",
        fr: "Gusto vs ADP — Meilleur logiciel de paie ?",
        es: "Gusto vs ADP — Mejor software de nomina?",
        pt: "Gusto vs ADP — Melhor software de folha de pagamento?",
        de: "Gusto vs ADP — Beste Gehaltsabrechnungssoftware?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "gusto-vs-adp",
    "rippling-vs-gusto",
    "paychex-vs-adp",
    "best-hr-payroll-software",
  ],
};

export default hr;
