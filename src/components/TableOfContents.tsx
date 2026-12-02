"use client";
import { useState } from "react";

interface TocItem { id: string; label: string; }

export default function TableOfContents({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="my-8 bg-gray-50 border border-gray-200 rounded-xl p-5">
      <button onClick={() => setOpen(!open)} className="flex items-center justify-between w-full text-left">
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">📑 Table of Contents</h2>
        <span className="text-gray-400 text-xs">{open ? "Hide" : "Show"}</span>
      </button>
      {open && (
        <ol className="mt-3 space-y-1.5 text-sm">
          {items.map((item, i) => (
            <li key={item.id}><a href={`#${item.id}`} className="text-blue-600 hover:text-blue-800 hover:underline">{i + 1}. {item.label}</a></li>
          ))}
        </ol>
      )}
    </nav>
  );
}
