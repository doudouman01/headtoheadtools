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
  const sector = getSectorLocalized(slug, "pt");
  if (!sector) return {};
  return {
    title: `Melhor Software para ${sector.name} — Comparativos e Análises`,
    description: sector.description,
    alternates: getLocalizedAlternates(`/${slug}`, "pt"),
    openGraph: { locale: "pt_BR" },
  };
}

export default async function PtSectorPage({ params }: Props) {
  const { sector: slug } = await params;
  const sector = getSectorLocalized(slug, "pt");
  if (!sector) notFound();

  const articles = getArticlesForSector(slug, "pt");

  return <SectorHub sector={sector} articles={articles} locale="pt" />;
}
