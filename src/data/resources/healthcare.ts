import type { ResourceSector } from "@/lib/resources";

const healthcare: ResourceSector = {
  sector: "healthcare",
  icon: "\u2695\uFE0F",
  names: {
    en: "Healthcare Professionals",
    fr: "Professionnels de Santé",
    es: "Profesionales de Salud",
    pt: "Profissionais de Saúde",
    de: "Gesundheitsfachkraefte",
  },
  taglines: {
    en: "AI tools, scheduling, clinical décision support, and practice management for healthcare professionals",
    fr: "Outils IA, prise de RDV, aide a la décision clinique et gestión de cabinet pour professionnels de santé",
    es: "Herramientas IA, citas, soporte de décision clínica y gestión de consulta para profesionales de salud",
    pt: "Ferramentas IA, agendamento, suporte a decisão clínica e gestão de consultorio para profissionais de saúde",
    de: "KI-Tools, Terminplanung, klinische Entscheidungshilfe und Praxismanagement für Gesundheitsfachkraefte",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Healthcare Professionals: The Practical Guide to Optimize Your Médical Practice with AI",
        fr: "IA Express — Professionnels de Santé : Le Guide Pratique pour Optimiser Votre Pratique Médicale avec l'IA",
        es: "IA Express — Profesionales de Salud: La Guía Práctica para Optimizar Tu Práctica Médica con IA",
        pt: "IA Express — Profissionais de Saúde: O Guía Prático para Otimizar Sua Prática Médica com IA",
        de: "KI Express — Gesundheitsfachkraefte: Der Praktische Leitfaden zur Optimierung Ihrer Medizinischen Praxis mit KI",
      },
      asin: "B0HKGJVDZ7",
      asinPaperback: "B0HKGK544L",
      asinByLocale: {
        fr: { kindle: "B0HKGJVDZ7", paperback: "B0HKGK544L" },
      },
      coverImage: {
        fr: "/images/resources/professionnels-santé-cover-fr.jpg",
      },
      status: "active",
      format: "Kindle + Paperback",
      availableLocales: ["fr"],
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: 10 AI Tools Every Healthcare Professional Should Use in 2027",
      fr: "Gratuit : 10 outils IA indispensables pour les professionnels de santé en 2027",
      es: "Grátis: 10 herramientas IA que todo profesional de salud deberia usar en 2027",
      pt: "Grátis: 10 ferramentas IA que todo profissional de saúde deveria usar em 2027",
      de: "Kostenlos: 10 KI-Tools die jede Gesundheitsfachkraft 2027 nutzen sollte",
    },
    downloadUrl: {
      fr: "/downloads/10-Outils-IA-Professionnels-Santé-2027.pdf",
    },
    status: "active",
    availableLocales: ["fr"],
  },
  videos: [
    {
      title: {
        en: "Doctolib vs Maiia — Best Médical Scheduling in France?",
        fr: "Doctolib vs Maiia — Meilleur outil de prise de RDV médical ?",
        es: "Doctolib vs Maiia — Mejor agenda médica en Francia?",
        pt: "Doctolib vs Maiia — Melhor agendamento médico na Franca?",
        de: "Doctolib vs Maiia — Beste Arztterminplanung in Frankreich?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "doctolib-vs-maiia",
    "dragon-médical-vs-nvoq",
    "uptodate-vs-dynamed",
    "doctolib-vs-zocdoc",
    "best-healthcare-software-2027",
  ],
};

export default healthcare;
