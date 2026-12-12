import type { Metadata } from "next";
import { getSector } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getAlternates } from "@/lib/hreflang";

const sector = getSector("fitness")!;

export const metadata: Metadata = {
  title: `Best Software for ${sector.name} — Membership & Class Booking`,
  description: sector.description,
  alternates: getAlternates("/fitness"),
};

const articles = [
  {
    slug: "mindbody-vs-gymdesk",
    title: "Mindbody vs Gymdesk (2026): Best Software for Fitness Studios & Gyms",
    excerpt: "Two popular gym management platforms compared on membership tools, class booking, pricing, and which fits your fitness business.",
    type: "comparison" as const,
  },
  {
    slug: "mindbody-vs-wellnessliving",
    title: "Mindbody vs WellnessLiving (2026): Gym & Studio Software Compared",
    excerpt: "The industry giant vs the value challenger — compare pricing, features, app marketplace, and customer reviews for fitness businesses.",
    type: "comparison" as const,
  },
  {
    slug: "zen-planner-vs-glofox",
    title: "Zen Planner vs Glofox (2026): Gym Management Software Showdown",
    excerpt: "Two gym-focused platforms compared on membership management, class scheduling, mobile apps, and pricing for fitness studios.",
    type: "comparison" as const,
  },
  {
    slug: "best-fitness-software",
    title: "7 Best Fitness & Gym Software (2026): Manage Members & Classes",
    excerpt:
      "Compare the top gym management platforms. We ranked Mindbody, Gymdesk, WellnessLiving, Zen Planner, Glofox, Vagaro and PushPress for 2026.",
    type: "best-of" as const,
  },
];

export default function FitnessPage() {
  return <SectorHub sector={sector} articles={articles} />;
}
