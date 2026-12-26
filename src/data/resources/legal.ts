import type { ResourceSector } from "@/lib/resources";

const legal: ResourceSector = {
  sector: "legal",
  icon: "⚖️",
  names: {
    en: "Legal & Law Firms",
    fr: "Avocats & Cabinets Juridiques",
    es: "Abogados & Bufetes de Abogados",
    pt: "Advogados & Escritorios de Advocacia",
    de: "Anwaelte & Kanzleien",
  },
  taglines: {
    en: "Essential AI tools, software comparisons, and resources for legal professionals",
    fr: "Outils IA essentiels, comparatifs logiciels et ressources pour les professionnels du droit",
    es: "Herramientas IA esenciales, comparativas de software y recursos para profesionales legales",
    pt: "Ferramentas IA essenciais, comparativos de software e recursos para profissionais juridicos",
    de: "Wichtige KI-Tools, Software-Vergleiche und Ressourcen fuer Rechtsanwaelte",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Lawyers: The Practical Guide to Transform Your Law Practice with AI",
        fr: "IA Express — Avocats : Le Guide Pratique pour Transformer Votre Cabinet avec l'IA",
        es: "IA Express — Abogados: La Guia Practica para Transformar Tu Bufete con IA",
        pt: "IA Express — Advogados: O Guia Pratico para Transformar Seu Escritorio com IA",
        de: "KI Express — Anwaelte: Der Praktische Leitfaden zur Transformation Ihrer Kanzlei mit KI",
      },
      amazonUrl: {
        en: "https://www.amazon.com/dp/B0HSH3L9YM?tag=mypagematch20-20",
      },
      status: "active",
      coverImage: "/images/resources/legal-lawyers-cover.png",
      format: "Kindle + Paperback",
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: 10 Must-Have AI Tools for Lawyers",
      fr: "Gratuit : 10 outils IA indispensables pour les avocats",
      es: "Gratis: 10 herramientas IA imprescindibles para abogados",
      pt: "Gratis: 10 ferramentas IA essenciais para advogados",
      de: "Kostenlos: 10 unverzichtbare KI-Tools fuer Anwaelte",
    },
    status: "coming-soon",
  },
  videos: [
    {
      title: {
        en: "Clio vs PracticePanther — Which Legal Software Wins?",
        fr: "Clio vs PracticePanther — Quel logiciel juridique gagne ?",
        es: "Clio vs PracticePanther — Cual software legal gana?",
        pt: "Clio vs PracticePanther — Qual software juridico vence?",
        de: "Clio vs PracticePanther — Welche Kanzleisoftware gewinnt?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "clio-vs-practicepanther",
    "legalzoom-vs-rocket-lawyer",
    "best-legal-software",
  ],
};

export default legal;
