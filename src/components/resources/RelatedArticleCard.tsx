import Link from "next/link";

interface Props {
  slug: string;
  sectorSlug: string;
  title: string;
  excerpt: string;
  locale: string;
  readLabel: string;
}

export default function RelatedArticleCard({ slug, sectorSlug, title, excerpt, locale, readLabel }: Props) {
  const prefix = locale === "en" ? "" : `/${locale}`;
  const href = `${prefix}/${sectorSlug}/${slug}`;

  return (
    <Link
      href={href}
      className="block rounded-xl border border-gray-200 bg-white p-5 hover:shadow-lg hover:border-blue-200 transition-all group"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">
            {title}
          </h3>
          <p className="mt-1 text-xs text-gray-500 leading-relaxed line-clamp-2">
            {excerpt}
          </p>
          <span className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-blue-600">
            {readLabel}
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
