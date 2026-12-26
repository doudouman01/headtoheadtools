import ComingSoonBadge from "./ComingSoonBadge";

interface Props {
  title: string;
  youtubeId: string;
  status: "active" | "coming-soon";
  watchLabel: string;
  comingSoonLabel: string;
}

export default function VideoCard({ title, youtubeId, status, watchLabel, comingSoonLabel }: Props) {
  const isActive = status === "active" && youtubeId;

  return (
    <div className={`rounded-xl border overflow-hidden transition-all ${isActive ? "bg-white border-gray-200 hover:shadow-lg" : "bg-gray-50 border-gray-100"}`}>
      {isActive ? (
        <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="w-full bg-gray-100 flex items-center justify-center" style={{ paddingBottom: "56.25%", position: "relative" }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-3">
              <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <ComingSoonBadge label={comingSoonLabel} />
          </div>
        </div>
      )}
      <div className="p-4">
        <h3 className={`font-semibold text-sm ${isActive ? "text-gray-900" : "text-gray-400"}`}>
          {title}
        </h3>
        {isActive && youtubeId && (
          <a
            href={`https://www.youtube.com/watch?v=${youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-700 font-medium mt-2"
          >
            {watchLabel}
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}
