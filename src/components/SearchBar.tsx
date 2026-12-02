"use client";
import { useState, useRef, useEffect } from "react";
import { sectors } from "@/lib/sectors";
import { useRouter } from "next/navigation";

interface SearchResult { label: string; href: string; type: string; }

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const allItems: SearchResult[] = sectors.flatMap((s) => [
    { label: s.name, href: `/${s.slug}`, type: "Sector" },
    ...s.tools.map((t) => ({ label: t, href: `/${s.slug}`, type: s.name })),
  ]);

  const results = query.length >= 2
    ? allItems.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
    : [];

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <div className="flex items-center bg-gray-100 rounded-lg px-3 py-1.5 gap-2">
        <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
        <input type="text" value={query} onChange={(e) => { setQuery(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} placeholder="Search tools..." className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-28 sm:w-40" />
      </div>
      {open && results.length > 0 && (
        <div className="absolute top-full mt-2 left-0 right-0 sm:w-72 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
          {results.map((r, i) => (
            <button key={i} onClick={() => { router.push(r.href); setOpen(false); setQuery(""); }} className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center justify-between gap-2">
              <span className="text-sm text-gray-900 truncate">{r.label}</span>
              <span className="text-xs text-gray-400 shrink-0">{r.type}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
