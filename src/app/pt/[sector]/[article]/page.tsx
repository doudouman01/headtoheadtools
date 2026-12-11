import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleContent, getAllArticleSlugs } from "@/lib/article-content";
import { getSectorLocalized } from "@/lib/sectors";
import { getLocalizedAlternates } from "@/lib/hreflang";
import ArticleRenderer from "@/components/ArticleRenderer";

// Import all PT content files
import "@/lib/content/pt";
import "@/lib/content/pt/batch2";

interface Props {
  params: Promise<{ sector: string; article: string }>;
}

export async function generateStaticParams() {
  return getAllArticleSlugs("pt").map(({ sector, article }) => ({
    sector,
    article,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sector, article } = await params;
  const content = getArticleContent("pt", sector, article);
  if (!content) return {};
  return {
    title: content.title,
    description: content.description,
    alternates: getLocalizedAlternates(`/${sector}/${article}`, "pt"),
    openGraph: { locale: "pt_BR" },
  };
}

export default async function PtArticlePage({ params }: Props) {
  const { sector, article } = await params;
  const content = getArticleContent("pt", sector, article);
  if (!content) notFound();
  return <ArticleRenderer content={content} />;
}
