import type { ResourceSector } from "@/lib/resources";

const telehealth: ResourceSector = {
  sector: "telehealth",
  icon: "🏥",
  names: {
    en: "Healthcare & Nursing",
    fr: "Santé & Soins Infirmiers",
    es: "Salud & Enfermeria",
    pt: "Saúde & Enfermagem",
    de: "Gesundheitswesen & Pflege",
  },
  taglines: {
    en: "AI tools, nursing software comparisons, and resources for healthcare professionals",
    fr: "Outils IA, comparatifs logiciels infirmiers et ressources pour les professionnels de santé",
    es: "Herramientas IA, comparativas de software de enfermeria y recursos para profesionales de salud",
    pt: "Ferramentas IA, comparativos de software de enfermagem e recursos para profissionais de saúde",
    de: "KI-Tools, Pflegesoftware-Vergleiche und Ressourcen für Gesundheitsfachkraefte",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Nurses: 66 Prompts, 5 Workflows, and a Complete Action Plan to Transform Your Nursing Practice",
        fr: "IA Express — Infirmiers : Le Guide Pratique pour Transformer Votre Pratique Infirmiere avec l'IA",
        es: "IA Express — Enfermeros: La Guía Práctica para Transformar Tu Práctica de Enfermeria con IA",
        pt: "IA Express — Enfermeiros: O Guía Prático para Transformar Sua Prática de Enfermagem com IA",
        de: "KI Express — Pflegekraefte: Der Praktische Leitfaden zur Transformation Ihrer Pflegepraxis mit KI",
      },
      asin: "B0HS2FLDKQ",
      asinPaperback: "B0HS44B416",
      asinByLocale: {
        en: { kindle: "B0HS2FLDKQ", paperback: "B0HS44B416" },
      },
      coverImage: "/images/resources/nurses-cover.png",
      status: "active",
      format: "Kindle + Paperback",
      availableLocales: ["en"],
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: 10 AI Tools Every Nurse Should Use in 2027",
      fr: "Gratuit : 10 outils IA indispensables pour les infirmiers",
      es: "Grátis: 10 herramientas IA que todo enfermero deberia usar",
      pt: "Grátis: 10 ferramentas IA que todo enfermeiro deveria usar",
      de: "Kostenlos: 10 KI-Tools die jede Pflegekraft 2027 nutzen sollte",
    },
    downloadUrl: "/downloads/10-AI-Tools-Every-Nurse-Should-Use-2027.pdf",
    status: "active",
    availableLocales: ["en"],
  },
  videos: [
    {
      title: {
        en: "MedBridge vs Relias — Best Nursing Education Platform?",
        fr: "MedBridge vs Relias — Meilleure plateforme de formation infirmiere ?",
        es: "MedBridge vs Relias — Mejor plataforma de formacion en enfermeria?",
        pt: "MedBridge vs Relias — Melhor plataforma de formacao em enfermagem?",
        de: "MedBridge vs Relias — Beste Pflegefortbildungsplattform?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "medbridge-vs-relias",
    "simplenursing-vs-boardvitals",
    "epic-vs-cerner",
    "nurse-scheduling-software-comparison",
    "best-nursing-software-2027",
    "simplepractice-vs-therapynotes",
    "jane-vs-therapynotes",
    "doxy-me-vs-simplepractice",
    "best-telehealth-software",
  ],
};

export default telehealth;
