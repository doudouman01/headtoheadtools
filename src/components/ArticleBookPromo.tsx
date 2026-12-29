"use client";

import { useState, useEffect } from "react";
import { buildAmazonUrl, getVisitorCountry } from "@/lib/amazonAffiliates";

interface ArticleBookPromoProps {
  title: string;
  description: string;
  kindleAsin: string;
  paperbackAsin: string;
  kindleLabel?: string;
  paperbackLabel?: string;
  colorClass?: string;
}

export default function ArticleBookPromo({
  title,
  description,
  kindleAsin,
  paperbackAsin,
  kindleLabel = "Get the Kindle Edition",
  paperbackLabel = "Get the Paperback",
  colorClass = "bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200",
}: ArticleBookPromoProps) {
  const [kindleUrl, setKindleUrl] = useState("");
  const [paperbackUrl, setPaperbackUrl] = useState("");

  useEffect(() => {
    const country = getVisitorCountry();
    setKindleUrl(buildAmazonUrl(kindleAsin, country));
    setPaperbackUrl(buildAmazonUrl(paperbackAsin, country));
  }, [kindleAsin, paperbackAsin]);

  return (
    <section className={`my-10 ${colorClass} border rounded-2xl p-6 sm:p-8`}>
      <h2 className="text-lg font-bold text-indigo-900 mb-3">{title}</h2>
      <p className="text-sm text-gray-600 mb-4" dangerouslySetInnerHTML={{ __html: description }} />
      <div className="flex flex-wrap gap-3">
        <a
          href={kindleUrl || "#"}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
        >
          {kindleLabel}
        </a>
        <a
          href={paperbackUrl || "#"}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex items-center gap-2 bg-white text-indigo-700 border border-indigo-300 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-50 transition-colors"
        >
          {paperbackLabel}
        </a>
      </div>
    </section>
  );
}
