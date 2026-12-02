import Link from "next/link";
import { sectors } from "@/lib/sectors";

export default function Header() {
  return (
    <header className="border-b border-gray-100 bg-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">
              Head<span className="text-blue-600">To</span>Head
              <span className="text-blue-600">Tools</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {sectors.map((sector) => (
              <Link
                key={sector.slug}
                href={`/${sector.slug}`}
                className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
              >
                {sector.icon} {sector.name}
              </Link>
            ))}
          </nav>
          <button
            className="md:hidden p-2 text-gray-600"
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
