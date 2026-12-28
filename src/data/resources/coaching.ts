import type { ResourceSector } from "@/lib/resources";

const coaching: ResourceSector = {
  sector: "coaches",
  icon: "🎯",
  names: {
    en: "Coaching & Consulting",
    fr: "Coaching & Conseil",
    es: "Coaching & Consultoria",
    pt: "Coaching & Consultoria",
    de: "Coaching & Beratung",
  },
  taglines: {
    en: "AI tools, scheduling, course platforms, and CRM comparisons for coaches and consultants",
    fr: "Outils IA, prise de RDV, plateformes de cours et CRM pour coachs et consultants",
    es: "Herramientas IA, agendamiento, plataformas de cursos y CRM para coaches y consultores",
    pt: "Ferramentas IA, agendamento, plataformas de cursos e CRM para coaches e consultores",
    de: "KI-Tools, Terminplanung, Kursplattformen und CRM fuer Coaches und Berater",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Coaches & Consultants: The Practical Guide to Transform Your Business with AI",
        fr: "IA Express — Coachs & Consultants : Guide Pratique pour Transformer Votre Activite avec l'IA",
        es: "IA Express — Coaches & Consultores: La Guia Practica para Transformar Tu Negocio con IA",
        pt: "IA Express — Coaches & Consultores: O Guia Pratico para Transformar Seu Negocio com IA",
        de: "KI Express — Coaches & Berater: Der Praktische Leitfaden zur Transformation Ihres Geschaefts mit KI",
      },
      asin: "B0HK4R6W3T",
      asinPaperback: "B0HK4Y1T5R",
      asinByLocale: {
        fr: { kindle: "B0HK4R6W3T", paperback: "B0HK4Y1T5R" },
      },
      coverImage: {
        fr: "/images/resources/coachs-consultants-cover-fr.png",
      },
      status: "active",
      format: "Kindle + Paperback",
      availableLocales: ["fr"],
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: 10 AI Tools Every Coach Should Use in 2027",
      fr: "Gratuit : 10 outils IA indispensables pour les coachs et consultants",
      es: "Gratis: 10 herramientas IA que todo coach deberia usar en 2027",
      pt: "Gratis: 10 ferramentas IA que todo coach deveria usar em 2027",
      de: "Kostenlos: 10 KI-Tools die jeder Coach 2027 nutzen sollte",
    },
    downloadUrl: {
      fr: "/downloads/10-Outils-IA-Coachs-Consultants-2027.pdf",
    },
    status: "active",
    availableLocales: ["fr"],
  },
  videos: [
    {
      title: {
        en: "Calendly vs Acuity — Best Scheduling for Coaches?",
        fr: "Calendly vs Acuity — Meilleur outil de prise de RDV pour coachs ?",
        es: "Calendly vs Acuity — Mejor herramienta de citas para coaches?",
        pt: "Calendly vs Acuity — Melhor agendamento para coaches?",
        de: "Calendly vs Acuity — Beste Terminplanung fuer Coaches?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "calendly-vs-acuity",
    "teachable-vs-thinkific",
    "kajabi-vs-teachable",
    "honeybook-vs-dubsado",
    "best-coaching-software-2027",
    "honeybook-vs-dubsado",
    "paperbell-vs-coachaccountable",
    "simplepractice-vs-practice-better",
    "best-coaching-software",
  ],
};

export default coaching;
