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
  const sector = getSectorLocalized(slug, "fr");
  if (!sector) return {};
  return {
    title: `Meilleur Logiciel pour ${sector.name} — Comparatifs et Avis`,
    description: sector.description,
    alternates: getLocalizedAlternates(`/${slug}`, "fr"),
    openGraph: { locale: "fr_FR" },
  };
}

export default async function FrSectorPage({ params }: Props) {
  const { sector: slug } = await params;
  const sector = getSectorLocalized(slug, "fr");
  if (!sector) notFound();

  const articles = getArticlesForSector(slug, "fr");

  return <SectorHub sector={sector} articles={articles} locale="fr" />;
}
