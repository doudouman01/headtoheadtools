import ComingSoonBadge from "./ComingSoonBadge";

interface Props {
  name: string;
  description: string;
  url: string;
  affiliate: boolean;
  status: "active" | "coming-soon";
  visitLabel: string;
  comingSoonLabel: string;
}

export default function ToolCard({ name, description, url, status, visitLabel, comingSoonLabel }: Props) {
  const isActive = status === "active";

  return (
    <div className={`rounded-xl border p-6 transition-all ${isActive ? "bg-white border-gray-200 hover:shadow-lg hover:border-blue-200" : "bg-gray-50 border-gray-100"}`}>
      <div className="flex items-start justify-between mb-3">
        <h3 className={`font-bold text-lg ${isActive ? "text-gray-900" : "text-gray-400"}`}>
          {name}
        </h3>
        {!isActive && <ComingSoonBadge label={comingSoonLabel} />}
      </div>
      <p className={`text-sm leading-relaxed mb-4 ${isActive ? "text-gray-600" : "text-gray-400"}`}>
        {description}
      </p>
      {isActive ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
        >
          {visitLabel}
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      ) : (
        <span className="text-sm text-gray-300 italic">{comingSoonLabel}</span>
      )}
    </div>
  );
}
