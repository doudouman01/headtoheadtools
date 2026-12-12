export interface ComparisonRow {
  feature: string;
  toolA: string;
  toolB: string;
  winner?: "a" | "b" | "tie";
}

export interface VerdictChoice {
  icon: string;
  toolName: string;
  reasons: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DetailSection {
  title: string;
  paragraphs: string[];
}

export interface WhoSection {
  toolA: { icon: string; title: string; items: string[]; colorClass: string };
  toolB: { icon: string; title: string; items: string[]; colorClass: string };
}

export interface PromoSection {
  type: "book" | "gumroad" | "toolcraftkit";
  title: string;
  description: string;
  links: { label: string; url: string; primary?: boolean }[];
  colorClass: string;
}

export interface ArticleContent {
  // Metadata
  sectorSlug: string;
  articleSlug: string;
  locale: "fr" | "es" | "pt" | "de";
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  date: string;
  readTime: string;

  // Breadcrumb
  sectorName: string;
  shortTitle: string;

  // Quick verdict
  verdict: {
    toolA: VerdictChoice;
    toolB: VerdictChoice;
  };

  // Comparison table
  comparisonTable: {
    toolAHeader: string;
    toolBHeader: string;
    rows: ComparisonRow[];
  };

  // Detailed sections
  sections: DetailSection[];

  // Who should pick what
  who: WhoSection;

  // Final verdict
  finalVerdict: {
    text: string;
    recommendation: string;
  };

  // Promo sections (optional)
  promos?: PromoSection[];

  // FAQ
  faq: FaqItem[];
}

// Registry of all translated article content
const contentRegistry: Record<string, ArticleContent> = {};

export function registerArticleContent(content: ArticleContent) {
  const key = `${content.locale}/${content.sectorSlug}/${content.articleSlug}`;
  contentRegistry[key] = content;
}

export function getArticleContent(
  locale: "fr" | "es" | "pt" | "de",
  sectorSlug: string,
  articleSlug: string
): ArticleContent | undefined {
  return contentRegistry[`${locale}/${sectorSlug}/${articleSlug}`];
}

export function getAllArticleSlugs(locale: "fr" | "es" | "pt" | "de"): { sector: string; article: string }[] {
  return Object.keys(contentRegistry)
    .filter((key) => key.startsWith(`${locale}/`))
    .map((key) => {
      const [, sector, article] = key.split("/");
      return { sector, article };
    });
}
