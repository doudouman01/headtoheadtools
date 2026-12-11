"use client";
import ReadingProgress from "./ReadingProgress";
import ShareButtons from "./ShareButtons";
import NewsletterSignup from "./NewsletterSignup";

export default function ArticleExtras({ url, title, locale = "en" }: { url: string; title: string; locale?: string }) {
  return (
    <>
      <ReadingProgress />
      <ShareButtons url={url} title={title} locale={locale} />
      <div className="my-10">
        <NewsletterSignup locale={locale} />
      </div>
    </>
  );
}
