"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { sectors } from "@/lib/sectors";
import SearchBar from "./SearchBar";
import DarkModeToggle from "./DarkModeToggle";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="border-b border-gray-100 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
              H2H
            </div>
            <span className="text-lg font-bold text-gray-900 hidden sm:inline">
              Head<span className="text-blue-600">ToHead</span>Tools
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {/* Industries dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all"
              >
                Industries
                <svg className={`w-4 h-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-[520px] bg-white rounded-xl shadow-xl border border-gray-200 p-4 z-50">
                  <div className="grid grid-cols-2 gap-1">
                    {sectors.map((sector) => (
                      <Link
                        key={sector.slug}
                        href={`/${sector.slug}`}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-blue-50 transition-all group"
                      >
                        <span className="text-lg">{sector.icon}</span>
                        <div>
                          <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600">{sector.name}</span>
                          <span className="block text-xs text-gray-400 leading-tight">{sector.tagline}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Link href="/about" className="text-sm text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all">
              About
            </Link>
            <Link href="/disclosure" className="text-sm text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all">
              Disclosure
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <SearchBar />
            <LanguageSwitcher />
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

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-3 space-y-1">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 pt-1 pb-2">Industries</p>
            {sectors.map((sector) => (
              <Link
                key={sector.slug}
                href={`/${sector.slug}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2.5 rounded-lg transition-all"
              >
                <span className="text-lg">{sector.icon}</span>
                <div>
                  <span className="font-medium block text-sm">{sector.name}</span>
                  <span className="text-xs text-gray-400">{sector.tagline}</span>
                </div>
              </Link>
            ))}
            <div className="border-t border-gray-100 pt-2 mt-2 flex items-center gap-4">
              <Link href="/about" onClick={() => setMenuOpen(false)} className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2">About</Link>
              <Link href="/disclosure" onClick={() => setMenuOpen(false)} className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2">Disclosure</Link>
              <div className="ml-auto">
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
