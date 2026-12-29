import type { ResourceSector } from "@/lib/resources";
import { sectorArticles } from "@/lib/articles";
import ResourceHero from "./ResourceHero";
import ToolCard from "./ToolCard";
import BookCard from "./BookCard";
import LeadMagnetCard from "./LeadMagnetCard";
import LeadCaptureForm from "./LeadCaptureForm";
import VideoCard from "./VideoCard";
import RelatedArticleCard from "./RelatedArticleCard";

interface Dict {
  recommended_tools: string;
  our_guides: string;
  free_resources: string;
  watch_learn: string;
  related_comparisons: string;
  visit_website: string;
  buy_on_amazon: string;
  coming_soon: string;
  get_free: string;
  watch_video: string;
  read_comparison: string;
  subscribe_lead: string;
  email_placeholder: string;
  all_resources: string;
}

interface Props {
  data: ResourceSector;
  locale: string;
  dict: Dict;
}

export default function ResourcePage({ data, locale, dict }: Props) {
  const name = data.names[locale] ?? data.names.en;
  const tagline = data.taglines[locale] ?? data.taglines.en;
  const prefix = locale === "en" ? "" : `/${locale}`;

  // Get related articles from the articles registry
  const articles = sectorArticles[data.sector] ?? [];
  const relatedList = data.relatedArticles
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter(Boolean);

  const activeTools = data.tools.filter((t) => t.status === "active");
  const comingSoonTools = data.tools.filter((t) => t.status === "coming-soon");

  return (
    <>
      <ResourceHero
        icon={data.icon}
        name={name}
        tagline={tagline}
        breadcrumbLabel={dict.all_resources}
        breadcrumbHref={`${prefix}/resources`}
      />

      {/* Recommended Tools — only show when there are tools */}
      {data.tools.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{dict.recommended_tools}</h2>
          <p className="text-gray-500 text-sm mb-8">{data.tools.length} {locale === "fr" ? "outils" : locale === "es" ? "herramientas" : locale === "pt" ? "ferramentas" : locale === "de" ? "Tools" : "tools"}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...activeTools, ...comingSoonTools].map((tool) => (
              <ToolCard
                key={tool.name}
                name={tool.name}
                description={tool.description[locale] ?? tool.description.en}
                url={tool.url}
                affiliate={tool.affiliate}
                status={tool.status}
                visitLabel={dict.visit_website}
                comingSoonLabel={dict.coming_soon}
              />
            ))}
          </div>
        </section>
      )}

      {/* Our Guides — Books */}
      {data.books.length > 0 && (
        <section className="bg-gradient-to-b from-amber-50/30 to-white py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-2xl">📚</span>
              <h2 className="text-2xl font-bold text-gray-900">{dict.our_guides}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.books.map((book, i) => {
                  const isAvailable = !book.availableLocales || book.availableLocales.includes(locale);
                  const localeAsin = book.asinByLocale?.[locale];
                  const resolvedAsin = localeAsin?.kindle ?? book.asin;
                  return (
                    <BookCard
                      key={i}
                      title={book.title[locale] ?? book.title.en}
                      asin={isAvailable ? resolvedAsin : undefined}
                      status={isAvailable ? book.status : "coming-soon"}
                      format={book.format}
                      coverImage={isAvailable ? (typeof book.coverImage === "object" ? (book.coverImage[locale] ?? (book.availableLocales?.includes(locale) ? book.coverImage.en : undefined)) : book.coverImage) : undefined}
                      buyLabel={dict.buy_on_amazon}
                      comingSoonLabel={dict.coming_soon}
                    />
                  );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Free Resources — Lead Magnet */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">{dict.free_resources}</h2>
        {(() => {
          const lmAvailable = !data.leadMagnet.availableLocales || data.leadMagnet.availableLocales.includes(locale);
          if (!lmAvailable) {
            return (
              <LeadMagnetCard
                title={data.leadMagnet.title[locale] ?? data.leadMagnet.title.en}
                status="coming-soon"
                getLabel={dict.get_free}
                emailPlaceholder={dict.email_placeholder}
                comingSoonLabel={dict.coming_soon}
              />
            );
          }
          const rawDl = data.leadMagnet.downloadUrl;
          const resolvedDl = typeof rawDl === "object" ? (rawDl[locale] ?? rawDl.en) : rawDl;
          if (resolvedDl) {
            return (
              <LeadCaptureForm
                sector={data.sector}
                source={`lead-magnet${locale !== "en" ? `-${locale}` : ""}`}
                downloadUrl={data.leadMagnet.status === "active" ? resolvedDl : undefined}
                locale={locale}
                guideName={data.leadMagnet.guideName?.[locale] ?? data.leadMagnet.guideName?.en}
              />
            );
          }
          return (
            <LeadMagnetCard
              title={data.leadMagnet.title[locale] ?? data.leadMagnet.title.en}
              status={data.leadMagnet.status}
              brevoFormId={data.leadMagnet.brevoFormId}
              getLabel={dict.get_free}
              emailPlaceholder={dict.email_placeholder}
              comingSoonLabel={dict.coming_soon}
            />
          );
        })()}
      </section>

      {/* Watch & Learn — Videos */}
      {data.videos.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-2xl">🎬</span>
              <h2 className="text-2xl font-bold text-gray-900">{dict.watch_learn}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.videos.map((video, i) => (
                <VideoCard
                  key={i}
                  title={video.title[locale] ?? video.title.en}
                  youtubeId={video.youtubeId}
                  status={video.status}
                  watchLabel={dict.watch_video}
                  comingSoonLabel={dict.coming_soon}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Comparisons */}
      {relatedList.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-2xl">⚔️</span>
            <h2 className="text-2xl font-bold text-gray-900">{dict.related_comparisons}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedList.map((article) => {
              if (!article) return null;
              const tr = locale !== "en" && article.translations?.[locale as "fr" | "es" | "pt" | "de"];
              return (
                <RelatedArticleCard
                  key={article.slug}
                  slug={article.slug}
                  sectorSlug={data.sector}
                  title={tr ? tr.title : article.title}
                  excerpt={tr ? tr.excerpt : article.excerpt}
                  locale={locale}
                  readLabel={dict.read_comparison}
                />
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}
