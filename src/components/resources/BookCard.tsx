import ComingSoonBadge from "./ComingSoonBadge";

interface Props {
  title: string;
  amazonUrl: string;
  status: "active" | "coming-soon";
  format?: string;
  buyLabel: string;
  comingSoonLabel: string;
}

export default function BookCard({ title, amazonUrl, status, format, buyLabel, comingSoonLabel }: Props) {
  const isActive = status === "active";

  return (
    <div className={`rounded-xl border p-6 transition-all ${isActive ? "bg-amber-50/50 border-amber-200 hover:shadow-lg" : "bg-gray-50 border-gray-100"}`}>
      {/* Book icon placeholder */}
      <div className={`w-full h-40 rounded-lg flex items-center justify-center mb-4 ${isActive ? "bg-gradient-to-br from-amber-100 to-amber-200" : "bg-gray-100"}`}>
        <span className="text-5xl">{isActive ? "📘" : "📕"}</span>
      </div>

      <h3 className={`font-bold text-sm leading-tight mb-2 ${isActive ? "text-gray-900" : "text-gray-400"}`}>
        {title}
      </h3>

      {format && (
        <span className={`inline-block text-xs px-2 py-0.5 rounded-full mb-3 ${isActive ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-400"}`}>
          {format}
        </span>
      )}

      {isActive ? (
        <a
          href={amazonUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="block w-full text-center text-sm font-semibold text-white bg-amber-600 hover:bg-amber-700 px-4 py-2.5 rounded-lg transition-colors"
        >
          {buyLabel} →
        </a>
      ) : (
        <div className="text-center">
          <ComingSoonBadge label={comingSoonLabel} />
        </div>
      )}
    </div>
  );
}
