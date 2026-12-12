import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleContent, getAllArticleSlugs } from "@/lib/article-content";
import { getSectorLocalized } from "@/lib/sectors";
import { getLocalizedAlternates } from "@/lib/hreflang";
import ArticleRenderer from "@/components/ArticleRenderer";

// Import all DE content files
import "@/lib/content/de";
import "@/lib/content/de/batch2";

interface Props {
  params: Promise<{ sector: string; article: string }>;
}

export async function generateStaticParams() {
  return getAllArticleSlugs("de").map(({ sector, article }) => ({
    sector,
    article,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sector, article } = await params;
  const content = getArticleContent("de", sector, article);
  if (!content) return {};
  return {
    title: content.title,
    description: content.description,
    alternates: getLocalizedAlternates(`/${sector}/${article}`, "de"),
    openGraph: { locale: "de_DE" },
  };
}

export default async function DeArticlePage({ params }: Props) {
  const { sector, article } = await params;
  const content = getArticleContent("de", sector, article);
  if (!content) notFound();
  return <ArticleRenderer content={content} />;
}
