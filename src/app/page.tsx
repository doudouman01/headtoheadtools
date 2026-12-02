import { sectors } from "@/lib/sectors";
import SectorCard from "@/components/SectorCard";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 py-24 px-4">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djJoLTJ2LTJoMnptMC00aDJ2MmgtMnYtMnptLTQgOHYtMmgydjJoLTJ6bTIgMHYyaC0ydi0yaDJ6bTItMnYyaC0ydi0yaDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-blue-100 text-sm px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Trusted by professionals worldwide
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Stop Guessing.
            <br />
            <span className="text-blue-200">Start Comparing.</span>
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Honest, side-by-side SaaS comparisons built for real professionals.
            No sponsored rankings. No hidden agendas. Just clarity.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#industries"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
            >
              Browse Comparisons
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-6 py-3 text-white border border-white/30 font-medium rounded-lg hover:bg-white/10 transition-colors"
            >
              How We Compare
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-900">4</div>
            <div className="text-xs text-gray-500 mt-0.5">Industries</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">30+</div>
            <div className="text-xs text-gray-500 mt-0.5">Tools Compared</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">100%</div>
            <div className="text-xs text-gray-500 mt-0.5">Independent</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">Free</div>
            <div className="text-xs text-gray-500 mt-0.5">Always</div>
          </div>
        </div>
      </section>

      {/* Sector Grid */}
      <section id="industries" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Choose Your Industry
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            We compare the leading tools in each sector so you can make a
            confident decision in minutes, not hours.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((sector) => (
            <SectorCard key={sector.slug} sector={sector} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            How We Compare
          </h2>
          <p className="text-gray-500 text-center mb-14 max-w-lg mx-auto">
            A simple, honest process — no shortcuts, no paid placements.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-5 text-xl font-bold shadow-lg shadow-blue-200">
                1
              </div>
              <h3 className="font-bold text-lg mb-2">Deep Research</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                We dig into features, pricing, reviews, and real user feedback
                for every tool in the category. No surface-level lists.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-5 text-xl font-bold shadow-lg shadow-blue-200">
                2
              </div>
              <h3 className="font-bold text-lg mb-2">Head-to-Head Breakdown</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Side-by-side on what actually matters: pricing, ease of use,
                integrations, and the features your industry needs.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-5 text-xl font-bold shadow-lg shadow-blue-200">
                3
              </div>
              <h3 className="font-bold text-lg mb-2">You Pick the Winner</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Clear recommendations by use case. We tell you who each tool
                is best for — and who should avoid it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Ready to Find Your Perfect Tool?
          </h2>
          <p className="text-gray-500 mb-8 max-w-lg mx-auto">
            Pick your industry above and start comparing — it takes 5 minutes to
            find a tool that could save you hours every week.
          </p>
          <a
            href="#industries"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
          >
            Browse All Comparisons
          </a>
        </div>
      </section>

      {/* Trust / Disclosure */}
      <section className="border-t border-gray-100 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 py-10 text-center">
          <h3 className="font-semibold text-gray-700 text-sm mb-2">
            Transparency First
          </h3>
          <p className="text-gray-400 text-xs leading-relaxed">
            Some links on this site are affiliate links — we may earn a small
            commission if you sign up at no extra cost to you. This never
            influences our rankings. We include tools without affiliate programs
            when they deserve a spot.{" "}
            <Link href="/disclosure" className="underline hover:text-gray-600">
              Read our full disclosure.
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
