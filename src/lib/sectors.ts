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
  {
    slug: "freelancers",
    name: "Freelancers",
    tagline: "Invoicing, accounting & business management",
    description:
      "Compare invoicing, accounting, and business management tools built for freelancers and solopreneurs. From time tracking to tax prep, find the tools that let you focus on your craft.",
    icon: "💼",
    color: "bg-blue-50 border-blue-200 text-blue-800",
    tools: [
      "FreshBooks",
      "Wave",
      "Bonsai",
      "AND.CO",
      "Honeybook",
      "QuickBooks Self-Employed",
      "Xero",
      "Harpoon",
    ],
  },
  {
    slug: "dentists",
    name: "Dentists",
    tagline: "Practice management & patient communication",
    description:
      "Compare dental practice management software, patient scheduling tools, and communication platforms. Find the right system for your clinic, from solo practice to multi-location groups.",
    icon: "🦷",
    color: "bg-cyan-50 border-cyan-200 text-cyan-800",
    tools: [
      "Dentrix",
      "Open Dental",
      "CareStack",
      "Curve Dental",
      "Eaglesoft",
      "tab32",
      "Dentally",
      "Planet DDS",
    ],
  },
  {
    slug: "photographers",
    name: "Photographers",
    tagline: "CRM, galleries & client management",
    description:
      "Compare CRM platforms, gallery delivery tools, and business management software built for professional photographers. Manage bookings, deliver galleries, and get paid faster.",
    icon: "📸",
    color: "bg-amber-50 border-amber-200 text-amber-800",
    tools: [
      "Pic-Time",
      "ShootProof",
      "Pixieset",
      "SmugMug",
      "CloudSpot",
      "HoneyBook",
      "Dubsado",
      "Studio Ninja",
      "Lightroom",
      "Capture One",
      "Aftershoot",
      "Imagen",
      "Sprout Studio",
      "Pixellu",
    ],
  },
  {
    slug: "fitness",
    name: "Fitness & Gyms",
    tagline: "Membership, scheduling & class booking",
    description:
      "Compare gym management software, class booking systems, and membership platforms for fitness studios, personal trainers, and gym owners. Automate bookings and grow your member base.",
    icon: "🏋️",
    color: "bg-red-50 border-red-200 text-red-800",
    tools: [
      "Mindbody",
      "Gymdesk",
      "Zen Planner",
      "Glofox",
      "WellnessLiving",
      "TeamUp",
      "PushPress",
      "Exercise.com",
    ],
  },
  {
    slug: "ecommerce",
    name: "E-commerce Tools",
    tagline: "Email marketing, reviews & conversion tools",
    description:
      "Compare the best email marketing platforms, review tools, and conversion optimization software for e-commerce stores. Boost sales with the right tech stack for your online shop.",
    icon: "🛒",
    color: "bg-violet-50 border-violet-200 text-violet-800",
    tools: [
      "Klaviyo",
      "Omnisend",
      "Mailchimp",
      "Yotpo",
      "Judge.me",
      "Stamped.io",
      "Privy",
      "Drip",
    ],
  },
];

export function getSector(slug: string): Sector | undefined {
  return sectors.find((s) => s.slug === slug);
}
