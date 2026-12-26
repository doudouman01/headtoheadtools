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
  tools: [
    {
      name: "Clio",
      url: "https://www.clio.com",
      affiliate: false,
      status: "coming-soon",
      description: {
        en: "The leading cloud-based legal practice management platform for law firms of all sizes.",
        fr: "La principale plateforme cloud de gestion de cabinet juridique pour toutes tailles de cabinets.",
        es: "La plataforma lider de gestion de practicas legales en la nube para bufetes de todos los tamanos.",
        pt: "A principal plataforma de gestao de escritorios juridicos na nuvem para escritorios de todos os portes.",
        de: "Die fuehrende Cloud-Plattform fuer Kanzleimanagement fuer Kanzleien aller Groessen.",
      },
    },
    {
      name: "PracticePanther",
      url: "https://www.practicepanther.com",
      affiliate: false,
      status: "coming-soon",
      description: {
        en: "All-in-one legal practice management with built-in billing and time tracking.",
        fr: "Gestion de cabinet juridique tout-en-un avec facturation et suivi du temps integres.",
        es: "Gestion de practicas legales todo-en-uno con facturacion y seguimiento de tiempo integrados.",
        pt: "Gestao de escritorio juridico tudo-em-um com faturamento e controle de tempo integrados.",
        de: "All-in-One Kanzleimanagement mit integrierter Abrechnung und Zeiterfassung.",
      },
    },
    {
      name: "MyCase",
      url: "https://www.mycase.com",
      affiliate: false,
      status: "coming-soon",
      description: {
        en: "Legal case management software with client portal and document management.",
        fr: "Logiciel de gestion de dossiers juridiques avec portail client et gestion documentaire.",
        es: "Software de gestion de casos legales con portal de clientes y gestion de documentos.",
        pt: "Software de gestao de casos juridicos com portal do cliente e gestao de documentos.",
        de: "Kanzleisoftware mit Mandantenportal und Dokumentenmanagement.",
      },
    },
    {
      name: "Smokeball",
      url: "https://www.smokeball.com",
      affiliate: false,
      status: "coming-soon",
      description: {
        en: "Legal practice management focused on productivity and automatic time tracking.",
        fr: "Gestion de cabinet juridique axee sur la productivite et le suivi automatique du temps.",
        es: "Gestion de practicas legales enfocada en productividad y seguimiento automatico del tiempo.",
        pt: "Gestao de escritorio juridico focada em produtividade e controle automatico de tempo.",
        de: "Kanzleimanagement mit Fokus auf Produktivitaet und automatischer Zeiterfassung.",
      },
    },
    {
      name: "CASEpeer",
      url: "https://www.casepeer.com",
      affiliate: false,
      status: "coming-soon",
      description: {
        en: "Personal injury case management with built-in demand generation and medical records tracking.",
        fr: "Gestion de dossiers de dommages corporels avec generation de demandes et suivi des dossiers medicaux.",
        es: "Gestion de casos de lesiones personales con generacion de demandas y seguimiento de registros medicos.",
        pt: "Gestao de casos de lesoes pessoais com geracao de demandas e acompanhamento de prontuarios medicos.",
        de: "Fallmanagement fuer Personenschaeden mit Anspruchsgenerierung und Aktenmanagement.",
      },
    },
  ],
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
        fr: "https://www.amazon.fr/dp/B0HSH3L9YM?tag=mypagematch-21",
        es: "https://www.amazon.es/dp/B0HSH3L9YM?tag=mypagematches-21",
        pt: "https://www.amazon.com/dp/B0HSH3L9YM?tag=mypagematch20-20",
        de: "https://www.amazon.de/dp/B0HSH3L9YM?tag=mypagematch04-21",
      },
      status: "active",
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
