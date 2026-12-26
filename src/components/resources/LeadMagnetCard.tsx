"use client";

import ComingSoonBadge from "./ComingSoonBadge";

interface Props {
  title: string;
  status: "active" | "coming-soon";
  brevoFormId?: string;
  getLabel: string;
  emailPlaceholder: string;
  comingSoonLabel: string;
}

export default function LeadMagnetCard({ title, status, getLabel, emailPlaceholder, comingSoonLabel }: Props) {
  const isActive = status === "active";

  return (
    <div className={`rounded-2xl border p-8 ${isActive ? "bg-gradient-to-br from-green-50 to-emerald-50 border-green-200" : "bg-gray-50 border-gray-100"}`}>
      <div className="max-w-xl mx-auto text-center">
        <div className="text-4xl mb-4">{isActive ? "🎁" : "📦"}</div>
        <h3 className={`font-bold text-xl mb-2 ${isActive ? "text-gray-900" : "text-gray-400"}`}>
          {title}
        </h3>

        {isActive ? (
          <form
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder={emailPlaceholder}
              className="flex-1 px-4 py-2.5 rounded-lg border border-green-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              {getLabel} →
            </button>
          </form>
        ) : (
          <div className="mt-6">
            <ComingSoonBadge label={comingSoonLabel} />
            <p className="mt-3 text-sm text-gray-400">
              {isActive ? "" : "🔔"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
