export interface Sector {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  tools: string[];
}

export const sectors: Sector[] = [
  {
    slug: "restaurants",
    name: "Restaurants",
    tagline: "POS, ordering & management software",
    description:
      "Compare the best point-of-sale systems, online ordering platforms, and restaurant management software. From food trucks to multi-location chains, find the right tools for your operation.",
    icon: "🍽️",
    color: "bg-orange-50 border-orange-200 text-orange-800",
    tools: [
      "Toast",
      "Square for Restaurants",
      "Clover",
      "TouchBistro",
      "Lightspeed Restaurant",
      "SpotOn",
      "Revel",
      "Aloha",
    ],
  },
  {
    slug: "salons",
    name: "Salons & Spas",
    tagline: "Booking, scheduling & salon management",
    description:
      "Compare booking systems, scheduling software, and all-in-one salon management platforms. Whether you run a solo chair or a multi-location salon, find the perfect fit.",
    icon: "💇",
    color: "bg-pink-50 border-pink-200 text-pink-800",
    tools: [
      "Vagaro",
      "Fresha",
      "Booksy",
      "GlossGenius",
      "Boulevard",
      "Mangomint",
      "Square Appointments",
      "Zenoti",
    ],
  },
  {
    slug: "coaches",
    name: "Coaches & Therapists",
    tagline: "CRM, scheduling & practice management",
    description:
      "Compare CRM platforms, client management tools, and practice software built for coaches, therapists, and wellness professionals. Manage clients, invoices, and scheduling in one place.",
    icon: "🧠",
    color: "bg-purple-50 border-purple-200 text-purple-800",
    tools: [
      "HoneyBook",
      "Dubsado",
      "Practice Better",
      "SimplePractice",
      "Paperbell",
      "CoachAccountable",
      "Bonsai",
      "Plutio",
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "CRM, lead gen & AI tools for agents",
    description:
      "Compare CRM systems, lead generation tools, and AI-powered platforms built for real estate agents and brokers. Close more deals with the right technology stack.",
    icon: "🏠",
    color: "bg-emerald-50 border-emerald-200 text-emerald-800",
    tools: [
      "Follow Up Boss",
      "kvCORE",
      "LionDesk",
      "Wise Agent",
      "Real Geeks",
      "Sierra Interactive",
      "Chime",
      "Lofty",
    ],
  },
];

export function getSector(slug: string): Sector | undefined {
  return sectors.find((s) => s.slug === slug);
}
