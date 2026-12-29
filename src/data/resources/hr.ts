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
    en: "AI tools, HR software comparisons, and resources for HR professionals",
    fr: "Outils IA, comparatifs logiciels RH et ressources pour les professionnels RH",
    es: "Herramientas IA, comparativas de software RRHH y recursos para profesionales de RRHH",
    pt: "Ferramentas IA, comparativos de software RH e recursos para profissionais de RH",
    de: "KI-Tools, HR-Software-Vergleiche und Ressourcen für HR-Profis",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — HR Professionals: 66 Prompts, 5 Workflows, and a Complete Action Plan to Transform Your HR Practice",
        fr: "IA Express — Professionnels RH : Le Guide Pratique pour Transformer Vos RH avec l'IA",
        es: "IA Express — Profesionales de RRHH: La Guía Práctica para Transformar Tus RRHH con IA",
        pt: "IA Express — Profissionais de RH: O Guía Prático para Transformar Seu RH com IA",
        de: "KI Express — HR-Profis: Der Praktische Leitfaden zur Transformation Ihrer HR mit KI",
      },
      asin: "B0HQYF99Q2",
      asinPaperback: "B0HRW2K2J8",
      asinByLocale: {
        en: { kindle: "B0HQYF99Q2", paperback: "B0HRW2K2J8" },
      },
      coverImage: "/images/resources/hr-professionals-cover.png",
      status: "active",
      format: "Kindle + Paperback",
      availableLocales: ["en"],
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: 10 AI Tools Every HR Professional Should Use in 2027",
      fr: "Gratuit : 10 outils IA indispensables pour les professionnels RH",
      es: "Grátis: 10 herramientas IA que todo profesional de RRHH deberia usar",
      pt: "Grátis: 10 ferramentas IA que todo profissional de RH deveria usar",
      de: "Kostenlos: 10 KI-Tools die jeder HR-Profi 2027 nutzen sollte",
    },
    downloadUrl: "/downloads/10-AI-Tools-Every-HR-Professional-Should-Use-2027.pdf",
    status: "active",
    availableLocales: ["en"],
  },
  videos: [
    {
      title: {
        en: "BambooHR vs Gusto — Best HR Software for SMBs?",
        fr: "BambooHR vs Gusto — Meilleur logiciel RH pour PME ?",
        es: "BambooHR vs Gusto — Mejor software RRHH para pymes?",
        pt: "BambooHR vs Gusto — Melhor software RH para PMEs?",
        de: "BambooHR vs Gusto — Beste HR-Software für KMU?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "bamboohr-vs-gusto",
    "workable-vs-breezy",
    "monday-hr-vs-bamboohr",
    "remote-vs-deel",
    "best-hr-software-2027",
  ],
};

export default hr;
