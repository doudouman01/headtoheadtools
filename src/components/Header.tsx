"use client";

import Link from "next/link";
import { useState } from "react";
import { sectors } from "@/lib/sectors";
import SearchBar from "./SearchBar";
import DarkModeToggle from "./DarkModeToggle";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-gray-100 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-1.5">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
              H2H
            </div>
            <span className="text-lg font-bold text-gray-900 hidden sm:inline">
              Head<span className="text-blue-600">ToHead</span>Tools
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {sectors.map((sector) => (
              <Link
                key={sector.slug}
                href={`/${sector.slug}`}
                className="text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg transition-all"
              >
                <span className="mr-1">{sector.icon}</span>
                {sector.name}
              </Link>
            ))}
            <Link
              href="/about"
              className="text-sm text-gray-400 hover:text-gray-600 px-3 py-2 rounded-lg transition-all ml-2"
            >
              About
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <SearchBar />
            <DarkModeToggle />
          <button
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
          </div>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-3 space-y-1">
            {sectors.map((sector) => (
              <Link
                key={sector.slug}
                href={`/${sector.slug}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-3 rounded-lg transition-all"
              >
                <span className="text-xl">{sector.icon}</span>
                <div>
                  <span className="font-medium block">{sector.name}</span>
                  <span className="text-xs text-gray-400">{sector.tagline}</span>
                </div>
              </Link>
            ))}
            <div className="border-t border-gray-100 pt-2 mt-2 flex gap-4">
              <Link href="/about" onClick={() => setMenuOpen(false)} className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2">
                About
              </Link>
              <Link href="/disclosure" onClick={() => setMenuOpen(false)} className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2">
                Disclosure
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
