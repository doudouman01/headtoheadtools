"use client";
import ReadingProgress from "./ReadingProgress";
import ShareButtons from "./ShareButtons";
import NewsletterSignup from "./NewsletterSignup";

export default function ArticleExtras({ url, title }: { url: string; title: string }) {
  return (
    <>
      <ReadingProgress />
      <ShareButtons url={url} title={title} />
      <div className="my-10">
        <NewsletterSignup />
      </div>
    </>
  );
}
