import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sectors, getSectorLocalized } from "@/lib/sectors";
import SectorHub from "@/components/SectorHub";
import { getLocalizedAlternates } from "@/lib/hreflang";
import { getArticlesForSector } from "@/lib/articles";

interface Props {
  params: Promise<{ sector: string }>;
}

export async function generateStaticParams() {
  return sectors.map((s) => ({ sector: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sector: slug } = await params;
  const sector = getSectorLocalized(slug, "es");
  if (!sector) return {};
  return {
    title: `Mejor Software para ${sector.name} — Comparativas y Reseñas`,
    description: sector.description,
    alternates: getLocalizedAlternates(`/${slug}`, "es"),
    openGraph: { locale: "es_ES" },
  };
}

export default async function EsSectorPage({ params }: Props) {
  const { sector: slug } = await params;
  const sector = getSectorLocalized(slug, "es");
  if (!sector) notFound();

  const articles = getArticlesForSector(slug, "es");

  return <SectorHub sector={sector} articles={articles} locale="es" />;
}
