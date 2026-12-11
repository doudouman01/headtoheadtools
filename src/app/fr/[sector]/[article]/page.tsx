import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleContent, getAllArticleSlugs } from "@/lib/article-content";
import { getSectorLocalized } from "@/lib/sectors";
import { getLocalizedAlternates } from "@/lib/hreflang";
import ArticleRenderer from "@/components/ArticleRenderer";

// Import all FR content files
import "@/lib/content/fr";

interface Props {
  params: Promise<{ sector: string; article: string }>;
}

export async function generateStaticParams() {
  return getAllArticleSlugs("fr").map(({ sector, article }) => ({
    sector,
    article,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sector, article } = await params;
  const content = getArticleContent("fr", sector, article);
  if (!content) return {};
  return {
    title: content.title,
    description: content.description,
    alternates: getLocalizedAlternates(`/${sector}/${article}`, "fr"),
    openGraph: { locale: "fr_FR" },
  };
}

export default async function FrArticlePage({ params }: Props) {
  const { sector, article } = await params;
  const content = getArticleContent("fr", sector, article);
  if (!content) notFound();
  return <ArticleRenderer content={content} />;
}
