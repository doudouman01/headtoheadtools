import type { ResourceSector } from "@/lib/resources";

const restaurants: ResourceSector = {
  sector: "restaurants",
  icon: "🍽️",
  names: {
    en: "Restaurants & Food Service",
    fr: "Restaurants & Restauration",
    es: "Restaurantes & Servicio de Comida",
    pt: "Restaurantes & Serviço de Alimentacao",
    de: "Restaurants & Gastronomie",
  },
  taglines: {
    en: "AI tools, POS comparisons, and resources for restaurant owners",
    fr: "Outils IA, comparatifs de caisses et ressources pour les restaurateurs",
    es: "Herramientas IA, comparativas de POS y recursos para duenos de restaurantes",
    pt: "Ferramentas IA, comparativos de POS e recursos para donos de restaurantes",
    de: "KI-Tools, Kassensystem-Vergleiche und Ressourcen für Restaurantbesitzer",
  },
  tools: [],
  books: [
    {
      title: {
        en: "AI Express — Restaurant Owners: The Practical Guide to Transform Your Restaurant with AI",
        fr: "IA Express — Restaurateurs : Le Guide Pratique pour Transformer Votre Restaurant avec l'IA",
        es: "IA Express — Duenos de Restaurantes: La Guía Práctica para Transformar Tu Restaurante con IA",
        pt: "IA Express — Donos de Restaurantes: O Guía Prático para Transformar Seu Restaurante com IA",
        de: "KI Express — Restaurantbesitzer: Der Praktische Leitfaden zur Transformation Ihres Restaurants mit KI",
      },
      asin: "",
      availableLocales: [],
      status: "coming-soon",
      format: "Kindle + Paperback",
    },
  ],
  leadMagnet: {
    title: {
      en: "Free: AI Toolkit for Restaurant Owners",
      fr: "Gratuit : Boite a outils IA pour les restaurateurs",
      es: "Grátis: Kit de herramientas IA para duenos de restaurantes",
      pt: "Grátis: Kit de ferramentas IA para donos de restaurantes",
      de: "Kostenlos: KI-Toolkit für Restaurantbesitzer",
    },
    status: "coming-soon",
  },
  videos: [
    {
      title: {
        en: "Toast vs Square — Best Restaurant POS?",
        fr: "Toast vs Square — Meilleure caisse pour restaurant ?",
        es: "Toast vs Square — Mejor POS para restaurantes?",
        pt: "Toast vs Square — Melhor POS para restaurantes?",
        de: "Toast vs Square — Bestes Restaurant-Kassensystem?",
      },
      youtubeId: "",
      status: "coming-soon",
    },
  ],
  relatedArticles: [
    "toast-vs-square",
    "toast-vs-touchbistro",
    "square-vs-clover",
    "best-restaurant-pos",
  ],
};

export default restaurants;
