import Link from "next/link";
import { sectors } from "@/lib/sectors";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="text-lg font-bold text-gray-900">
              Head<span className="text-blue-600">To</span>Head
              <span className="text-blue-600">Tools</span>
            </span>
            <p className="mt-2 text-sm text-gray-500">
              Honest, side-by-side SaaS comparisons built for real
              professionals.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm mb-3">
              Industries
            </h3>
            <ul className="space-y-2">
              {sectors.map((sector) => (
                <li key={sector.slug}>
                  <Link
                    href={`/${sector.slug}`}
                    className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    {sector.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm mb-3">
              Resources
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/methodology"
                  className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
                >
                  Our Methodology
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm mb-3">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/disclosure"
                  className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
                >
                  Affiliate Disclosure
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-400">
          <p>
            &copy; 2026 HeadToHeadTools. All rights
            reserved. This site contains affiliate links — we may earn a
            commission at no extra cost to you.
          </p>
        </div>
      </div>
    </footer>
  );
}
