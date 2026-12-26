import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getResourceSector, getAllResourceSectors } from "@/lib/resources";
import { getLocalizedAlternates } from "@/lib/hreflang";
import ResourcePage from "@/components/resources/ResourcePage";
import dict from "@/lib/dictionaries/es";

interface Props {
  params: Promise<{ sector: string }>;
}

export async function generateStaticParams() {
  return getAllResourceSectors().map((s) => ({ sector: s.sector }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sector: slug } = await params;
  const data = getResourceSector(slug);
  if (!data) return {};
  const name = data.names["es"] ?? data.names.en;
  return {
    title: `Recursos ${name} | HeadToHeadTools`,
    description: (data.taglines["es"] ?? data.taglines.en).slice(0, 155),
    alternates: getLocalizedAlternates(`/resources/${slug}`, "es"),
    openGraph: { locale: "es_ES" },
  };
}

export default async function EsResourceSectorPage({ params }: Props) {
  const { sector: slug } = await params;
  const data = getResourceSector(slug);
  if (!data) notFound();

  return <ResourcePage data={data} locale="es" dict={dict.resources} />;
}
