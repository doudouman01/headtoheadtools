import type { ResourceSector } from "@/lib/resources";

const telehealth: ResourceSector = {
  sector: "telehealth",
  icon: "🏥",
  names: {
    en: "Healthcare & Nursing",
    fr: "Sante & Soins Infirmiers",
    es: "Salud & Enfermeria",
    pt: "Saude & Enfermagem",
    de: "Gesundheitswesen & Pflege",
  },
  taglines: {
    en: "AI tools, practice management comparisons, and resources for healthcare professionals",
    fr: "Outils IA, comparatifs de gestion de cabinet et ressources pour les professionnels de sante",
    es: "Herramientas IA, comparativas de gestion de consultorios y recursos para profesionales de salud",
    pt: "Ferramentas IA, comparativos de gestao de clinicas e recursos para profissionais de saude",
    de: "KI-Tools, Praxismanagement-Vergleiche und Ressourcen fuer Gesundheitsfachkraefte",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Nurses: The Practical Guide to Transform Your Nursing Practice with AI",
        fr: "IA Express — Infirmiers : Le Guide Pratique pour Transformer Votre Pratique Infirmiere avec l'IA",
        es: "IA Express — Enfermeros: La Guia Practica para Transformar Tu Practica de Enfermeria con IA",
        pt: "IA Express — Enfermeiros: O Guia Pratico para Transformar Sua Pratica de Enfermagem com IA",
        de: "KI Express — Pflegekraefte: Der Praktische Leitfaden zur Transformation Ihrer Pflegepraxis mit KI",
      },
      asin: "B0HS2FLDKQ",
      asinPaperback: "B0HS44B416",
      status: "active",
      format: "Kindle + Paperback",
      availableLocales: ["en"],
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: AI Toolkit for Healthcare Professionals",
      fr: "Gratuit : Boite a outils IA pour les professionnels de sante",
      es: "Gratis: Kit de herramientas IA para profesionales de salud",
      pt: "Gratis: Kit de ferramentas IA para profissionais de saude",
      de: "Kostenlos: KI-Toolkit fuer Gesundheitsfachkraefte",
    },
    status: "coming-soon",
  },
  videos: [
    {
      title: {
        en: "SimplePractice vs TherapyNotes — Best Telehealth Platform?",
        fr: "SimplePractice vs TherapyNotes — Meilleure plateforme de telesante ?",
        es: "SimplePractice vs TherapyNotes — Mejor plataforma de telesalud?",
        pt: "SimplePractice vs TherapyNotes — Melhor plataforma de telessaude?",
        de: "SimplePractice vs TherapyNotes — Beste Telemedizin-Plattform?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "simplepractice-vs-therapynotes",
    "jane-vs-therapynotes",
    "doxy-me-vs-simplepractice",
    "best-telehealth-software",
  ],
};

export default telehealth;
