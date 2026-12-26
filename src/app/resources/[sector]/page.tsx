import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getResourceSector, getAllResourceSectors } from "@/lib/resources";
import { getAlternates } from "@/lib/hreflang";
import ResourcePage from "@/components/resources/ResourcePage";
import en from "@/lib/dictionaries/en";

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
  return {
    title: `${data.names.en} Resources — Tools, Guides & More | HeadToHeadTools`,
    description: data.taglines.en.slice(0, 155),
    alternates: getAlternates(`/resources/${slug}`),
  };
}

export default async function ResourceSectorPage({ params }: Props) {
  const { sector: slug } = await params;
  const data = getResourceSector(slug);
  if (!data) notFound();

  return <ResourcePage data={data} locale="en" dict={en.resources} />;
}
