import type { ResourceSector } from "@/lib/resources";

const ecommerce: ResourceSector = {
  sector: "ecommerce",
  icon: "🛒",
  names: {
    en: "E-Commerce & Online Stores",
    fr: "E-Commerce & Boutiques en Ligne",
    es: "E-Commerce & Tiendas en Linea",
    pt: "E-Commerce & Lojas Online",
    de: "E-Commerce & Online-Shops",
  },
  taglines: {
    en: "AI tools, platform comparisons, and resources for e-commerce businesses",
    fr: "Outils IA, comparatifs de plateformes et ressources pour les entreprises e-commerce",
    es: "Herramientas IA, comparativas de plataformas y recursos para negocios de e-commerce",
    pt: "Ferramentas IA, comparativos de plataformas e recursos para negocios de e-commerce",
    de: "KI-Tools, Plattform-Vergleiche und Ressourcen fuer E-Commerce-Unternehmen",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — E-Commerce: The Practical Guide to Transform Your Online Store with AI",
        fr: "IA Express — E-Commerce : Le Guide Pratique pour Transformer Votre Boutique en Ligne avec l'IA",
        es: "IA Express — E-Commerce: La Guia Practica para Transformar Tu Tienda en Linea con IA",
        pt: "IA Express — E-Commerce: O Guia Pratico para Transformar Sua Loja Online com IA",
        de: "KI Express — E-Commerce: Der Praktische Leitfaden zur Transformation Ihres Online-Shops mit KI",
      },
      asin: "",
      status: "coming-soon",
      format: "Kindle + Paperback",
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: AI Toolkit for E-Commerce Owners",
      fr: "Gratuit : Boite a outils IA pour les e-commercants",
      es: "Gratis: Kit de herramientas IA para duenos de e-commerce",
      pt: "Gratis: Kit de ferramentas IA para donos de e-commerce",
      de: "Kostenlos: KI-Toolkit fuer E-Commerce-Betreiber",
    },
    status: "coming-soon",
  },
  videos: [
    {
      title: {
        en: "Klaviyo vs Omnisend — Best E-Commerce Email Marketing?",
        fr: "Klaviyo vs Omnisend — Meilleur email marketing e-commerce ?",
        es: "Klaviyo vs Omnisend — Mejor email marketing para e-commerce?",
        pt: "Klaviyo vs Omnisend — Melhor email marketing para e-commerce?",
        de: "Klaviyo vs Omnisend — Bestes E-Commerce E-Mail-Marketing?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "klaviyo-vs-omnisend",
    "klaviyo-vs-mailchimp",
    "yotpo-vs-judgeme",
    "best-ecommerce-tools",
  ],
};

export default ecommerce;
