import type { ResourceSector } from "@/lib/resources";

const healthcare: ResourceSector = {
  sector: "healthcare",
  icon: "\u2695\uFE0F",
  names: {
    en: "Healthcare Professionals",
    fr: "Professionnels de Sante",
    es: "Profesionales de Salud",
    pt: "Profissionais de Saude",
    de: "Gesundheitsfachkraefte",
  },
  taglines: {
    en: "AI tools, scheduling, clinical decision support, and practice management for healthcare professionals",
    fr: "Outils IA, prise de RDV, aide a la decision clinique et gestion de cabinet pour professionnels de sante",
    es: "Herramientas IA, citas, soporte de decision clinica y gestion de consulta para profesionales de salud",
    pt: "Ferramentas IA, agendamento, suporte a decisao clinica e gestao de consultorio para profissionais de saude",
    de: "KI-Tools, Terminplanung, klinische Entscheidungshilfe und Praxismanagement fuer Gesundheitsfachkraefte",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Healthcare Professionals: The Practical Guide to Optimize Your Medical Practice with AI",
        fr: "IA Express — Professionnels de Sante : Le Guide Pratique pour Optimiser Votre Pratique Medicale avec l'IA",
        es: "IA Express — Profesionales de Salud: La Guia Practica para Optimizar Tu Practica Medica con IA",
        pt: "IA Express — Profissionais de Saude: O Guia Pratico para Otimizar Sua Pratica Medica com IA",
        de: "KI Express — Gesundheitsfachkraefte: Der Praktische Leitfaden zur Optimierung Ihrer Medizinischen Praxis mit KI",
      },
      asin: "B0HKGJVDZ7",
      asinPaperback: "B0HKGK544L",
      asinByLocale: {
        fr: { kindle: "B0HKGJVDZ7", paperback: "B0HKGK544L" },
      },
      coverImage: {
        fr: "/images/resources/professionnels-sante-cover-fr.jpg",
      },
      status: "active",
      format: "Kindle + Paperback",
      availableLocales: ["fr"],
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: 10 AI Tools Every Healthcare Professional Should Use in 2027",
      fr: "Gratuit : 10 outils IA indispensables pour les professionnels de sante en 2027",
      es: "Gratis: 10 herramientas IA que todo profesional de salud deberia usar en 2027",
      pt: "Gratis: 10 ferramentas IA que todo profissional de saude deveria usar em 2027",
      de: "Kostenlos: 10 KI-Tools die jede Gesundheitsfachkraft 2027 nutzen sollte",
    },
    downloadUrl: {
      fr: "/downloads/10-Outils-IA-Professionnels-Sante-2027.pdf",
    },
    status: "active",
    availableLocales: ["fr"],
  },
  videos: [
    {
      title: {
        en: "Doctolib vs Maiia — Best Medical Scheduling in France?",
        fr: "Doctolib vs Maiia — Meilleur outil de prise de RDV medical ?",
        es: "Doctolib vs Maiia — Mejor agenda medica en Francia?",
        pt: "Doctolib vs Maiia — Melhor agendamento medico na Franca?",
        de: "Doctolib vs Maiia — Beste Arztterminplanung in Frankreich?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "doctolib-vs-maiia",
    "dragon-medical-vs-nvoq",
    "uptodate-vs-dynamed",
    "doctolib-vs-zocdoc",
    "best-healthcare-software-2027",
  ],
};

export default healthcare;
