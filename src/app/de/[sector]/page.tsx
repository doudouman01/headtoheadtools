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
  const sector = getSectorLocalized(slug, "de");
  if (!sector) return {};
  return {
    title: `Beste Software für ${sector.name} — Vergleiche und Bewertungen`,
    description: sector.description,
    alternates: getLocalizedAlternates(`/${slug}`, "de"),
    openGraph: { locale: "de_DE" },
  };
}

export default async function DeSectorPage({ params }: Props) {
  const { sector: slug } = await params;
  const sector = getSectorLocalized(slug, "de");
  if (!sector) notFound();

  const articles = getArticlesForSector(slug, "de");

  return <SectorHub sector={sector} articles={articles} locale="de" />;
}
