import type { ResourceSector } from "@/lib/resources";

const entrepreneurs: ResourceSector = {
  sector: "entrepreneurs",
  icon: "\uD83D\uDE80",
  names: {
    en: "Entrepreneurs & Solopreneurs",
    fr: "Entrepreneurs et Solopreneurs",
    es: "Emprendedores y Solopreneurs",
    pt: "Empreendedores e Solopreneurs",
    de: "Unternehmer und Solopreneure",
  },
  taglines: {
    en: "AI tools, funnel builders, course platforms, and all-in-one solutions for entrepreneurs",
    fr: "Outils IA, tunnels de vente, plateformes de cours et solutions tout-en-un pour entrepreneurs",
    es: "Herramientas IA, creadores de embudos, plataformas de cursos y soluciones todo-en-uno para emprendedores",
    pt: "Ferramentas IA, criadores de funis, plataformas de cursos e solucoes tudo-em-um para empreendedores",
    de: "KI-Tools, Funnel-Builder, Kursplattformen und All-in-One-Loesungen fuer Unternehmer",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Entrepreneurs & Solopreneurs: The Practical Guide to Automate Your Business with AI",
        fr: "IA Express — Entrepreneurs & Solopreneurs : Guide Pratique pour Automatiser Votre Business avec l'IA",
        es: "IA Express — Emprendedores & Solopreneurs: La Guia Practica para Automatizar Tu Negocio con IA",
        pt: "IA Express — Empreendedores & Solopreneurs: O Guia Pratico para Automatizar Seu Negocio com IA",
        de: "KI Express — Unternehmer & Solopreneure: Der Praktische Leitfaden zur Automatisierung Ihres Business mit KI",
      },
      asin: "B0GZK2GDWT",
      asinPaperback: "B0HJNSB9YD",
      asinByLocale: {
        fr: { kindle: "B0GZK2GDWT", paperback: "B0HJNSB9YD" },
      },
      coverImage: {
        fr: "/images/resources/entrepreneurs-solopreneurs-cover-fr.jpg",
      },
      status: "active",
      format: "Kindle + Paperback",
      availableLocales: ["fr"],
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: 10 AI Tools Every Entrepreneur Should Use in 2027",
      fr: "Gratuit : 10 outils IA indispensables pour les entrepreneurs en 2027",
      es: "Gratis: 10 herramientas IA que todo emprendedor deberia usar en 2027",
      pt: "Gratis: 10 ferramentas IA que todo empreendedor deveria usar em 2027",
      de: "Kostenlos: 10 KI-Tools die jeder Unternehmer 2027 nutzen sollte",
    },
    downloadUrl: {
      fr: "/downloads/10-Outils-IA-Entrepreneurs-Solopreneurs-2027.pdf",
    },
    status: "active",
    availableLocales: ["fr"],
  },
  videos: [
    {
      title: {
        en: "ClickFunnels vs Systeme.io — Best All-in-One for Entrepreneurs?",
        fr: "ClickFunnels vs Systeme.io — Meilleur tout-en-un pour entrepreneurs ?",
        es: "ClickFunnels vs Systeme.io — Mejor todo-en-uno para emprendedores?",
        pt: "ClickFunnels vs Systeme.io — Melhor tudo-em-um para empreendedores?",
        de: "ClickFunnels vs Systeme.io — Bestes All-in-One fuer Unternehmer?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "clickfunnels-vs-systeme-io",
    "systeme-io-vs-kajabi",
    "clickfunnels-vs-wordpress",
    "monday-vs-notion",
    "best-entrepreneur-software-2027",
  ],
};

export default entrepreneurs;
