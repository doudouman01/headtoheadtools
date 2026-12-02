import Link from "next/link";

interface Article { title: string; href: string; badge: string; }

export default function RelatedArticles({ articles, sectorName }: { articles: Article[]; sectorName: string }) {
  if (articles.length === 0) return null;

  return (
    <section className="my-10 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
      <h2 className="text-lg font-bold text-gray-900 mb-4">📖 More {sectorName} Comparisons</h2>
      <div className="grid sm:grid-cols-2 gap-3">
        {articles.map((a) => (
          <Link key={a.href} href={a.href} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-sm transition-all group">
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full shrink-0">{a.badge}</span>
            <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">{a.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
