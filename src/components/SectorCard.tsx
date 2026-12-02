import Link from "next/link";
import type { Sector } from "@/lib/sectors";

export default function SectorCard({ sector }: { sector: Sector }) {
  return (
    <Link
      href={`/${sector.slug}`}
      className={`group block rounded-2xl border-2 p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 ${sector.color}`}
    >
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {sector.icon}
      </div>
      <h3 className="text-xl font-bold mb-1">{sector.name}</h3>
      <p className="text-sm opacity-70 mb-4">{sector.tagline}</p>
      <div className="flex flex-wrap gap-1.5">
        {sector.tools.slice(0, 3).map((tool) => (
          <span
            key={tool}
            className="text-xs px-2.5 py-1 rounded-full bg-white/70 font-medium"
          >
            {tool}
          </span>
        ))}
        {sector.tools.length > 3 && (
          <span className="text-xs px-2.5 py-1 rounded-full bg-white/70 font-medium">
            +{sector.tools.length - 3} more
          </span>
        )}
      </div>
      <div className="mt-4 text-sm font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        View comparisons
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}
