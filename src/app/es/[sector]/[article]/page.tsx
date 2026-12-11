import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleContent, getAllArticleSlugs } from "@/lib/article-content";
import { getSectorLocalized } from "@/lib/sectors";
import { getLocalizedAlternates } from "@/lib/hreflang";
import ArticleRenderer from "@/components/ArticleRenderer";

// Import all ES content files
import "@/lib/content/es";

interface Props {
  params: Promise<{ sector: string; article: string }>;
}

export async function generateStaticParams() {
  return getAllArticleSlugs("es").map(({ sector, article }) => ({
    sector,
    article,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sector, article } = await params;
  const content = getArticleContent("es", sector, article);
  if (!content) return {};
  return {
    title: content.title,
    description: content.description,
    alternates: getLocalizedAlternates(`/${sector}/${article}`, "es"),
    openGraph: { locale: "es_ES" },
  };
}

export default async function EsArticlePage({ params }: Props) {
  const { sector, article } = await params;
  const content = getArticleContent("es", sector, article);
  if (!content) notFound();
  return <ArticleRenderer content={content} />;
}
