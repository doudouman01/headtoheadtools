"use client";

import { useState, useEffect } from "react";
import { buildAmazonUrl, getVisitorCountry } from "@/lib/amazonAffiliates";
import ComingSoonBadge from "./ComingSoonBadge";

interface Props {
  title: string;
  asin?: string;
  status: "active" | "coming-soon";
  format?: string;
  coverImage?: string;
  buyLabel: string;
  comingSoonLabel: string;
}

export default function BookCard({ title, asin, status, format, coverImage, buyLabel, comingSoonLabel }: Props) {
  const isActive = status === "active";

  // Detect country ONLY on client after mount (cookie set by middleware)
  const [amazonUrl, setAmazonUrl] = useState<string>("");

  useEffect(() => {
    if (asin) {
      const country = getVisitorCountry();
      setAmazonUrl(buildAmazonUrl(asin, country));
    }
  }, [asin]);

  return (
    <div className={`rounded-xl border p-6 transition-all ${isActive ? "bg-amber-50/50 border-amber-200 hover:shadow-lg" : "bg-gray-50 border-gray-100"}`}>
      {/* Book cover */}
      <div className={`w-full h-48 rounded-lg flex items-center justify-center mb-4 overflow-hidden ${isActive ? "bg-gradient-to-br from-slate-800 to-slate-900" : "bg-gray-200"}`}>
        {coverImage && isActive ? (
          <img src={coverImage} alt={title} className="h-full w-auto object-contain" />
        ) : (
          <div className="text-center px-4">
            <div className={`text-xs font-bold tracking-widest uppercase mb-2 ${isActive ? "text-blue-400" : "text-gray-400"}`}>
              {isActive ? "AI EXPRESS" : comingSoonLabel.toUpperCase()}
            </div>
            <div className={`text-sm font-semibold leading-tight ${isActive ? "text-white" : "text-gray-500"}`}>
              {title.length > 60 ? title.substring(0, 57) + "..." : title}
            </div>
            <div className={`mt-2 w-8 h-0.5 mx-auto ${isActive ? "bg-amber-400" : "bg-gray-300"}`} />
          </div>
        )}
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
          href={amazonUrl || "#"}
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
