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
    en: "AI tools, practice management comparisons, and resources for coaches and consultants",
    fr: "Outils IA, comparatifs de gestion et ressources pour les coachs et consultants",
    es: "Herramientas IA, comparativas de gestion y recursos para coaches y consultores",
    pt: "Ferramentas IA, comparativos de gestao e recursos para coaches e consultores",
    de: "KI-Tools, Praxismanagement-Vergleiche und Ressourcen fuer Coaches und Berater",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Coaches: The Practical Guide to Transform Your Coaching Business with AI",
        fr: "IA Express — Coachs : Le Guide Pratique pour Transformer Votre Activite de Coaching avec l'IA",
        es: "IA Express — Coaches: La Guia Practica para Transformar Tu Negocio de Coaching con IA",
        pt: "IA Express — Coaches: O Guia Pratico para Transformar Seu Negocio de Coaching com IA",
        de: "KI Express — Coaches: Der Praktische Leitfaden zur Transformation Ihres Coaching-Geschaefts mit KI",
      },
      asin: "",
      status: "coming-soon",
      format: "Kindle + Paperback",
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: AI Toolkit for Coaches & Consultants",
      fr: "Gratuit : Boite a outils IA pour coachs et consultants",
      es: "Gratis: Kit de herramientas IA para coaches y consultores",
      pt: "Gratis: Kit de ferramentas IA para coaches e consultores",
      de: "Kostenlos: KI-Toolkit fuer Coaches und Berater",
    },
    status: "coming-soon",
  },
  videos: [
    {
      title: {
        en: "HoneyBook vs Dubsado — Best for Coaches?",
        fr: "HoneyBook vs Dubsado — Meilleur pour les coachs ?",
        es: "HoneyBook vs Dubsado — Mejor para coaches?",
        pt: "HoneyBook vs Dubsado — Melhor para coaches?",
        de: "HoneyBook vs Dubsado — Am besten fuer Coaches?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "honeybook-vs-dubsado",
    "paperbell-vs-coachaccountable",
    "simplepractice-vs-practice-better",
    "best-coaching-software",
  ],
};

export default coaching;
