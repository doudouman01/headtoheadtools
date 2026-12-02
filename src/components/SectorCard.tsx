import Link from "next/link";
import type { Sector } from "@/lib/sectors";

export default function SectorCard({ sector }: { sector: Sector }) {
  return (
    <Link
      href={`/${sector.slug}`}
      className={`block rounded-xl border p-6 transition-all hover:shadow-lg hover:-translate-y-1 ${sector.color}`}
    >
      <div className="text-3xl mb-3">{sector.icon}</div>
      <h3 className="text-lg font-bold mb-1">{sector.name}</h3>
      <p className="text-sm opacity-80 mb-3">{sector.tagline}</p>
      <div className="flex flex-wrap gap-1.5">
        {sector.tools.slice(0, 4).map((tool) => (
          <span
            key={tool}
            className="text-xs px-2 py-0.5 rounded-full bg-white/60 font-medium"
          >
            {tool}
          </span>
        ))}
        {sector.tools.length > 4 && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/60 font-medium">
            +{sector.tools.length - 4} more
          </span>
        )}
      </div>
    </Link>
  );
}
