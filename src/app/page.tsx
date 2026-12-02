import { sectors } from "@/lib/sectors";
import SectorCard from "@/components/SectorCard";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            Stop Guessing.{" "}
            <span className="text-blue-600">Start Comparing.</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Honest, side-by-side SaaS comparisons built for real professionals.
            No sponsored rankings. No hidden agendas. Just the tools you need to
            make the right choice for your business.
          </p>
        </div>
      </section>

      {/* Sector Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
          Choose Your Industry
        </h2>
        <p className="text-gray-500 text-center mb-10">
          We compare the leading tools in each sector so you don&apos;t have to.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((sector) => (
            <SectorCard key={sector.slug} sector={sector} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
            How We Compare
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">We Research</h3>
              <p className="text-sm text-gray-500">
                We dig into features, pricing, reviews, and real user feedback
                for every tool in the category.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">We Compare</h3>
              <p className="text-sm text-gray-500">
                Side-by-side breakdowns on what matters: price, ease of use,
                integrations, and industry-specific features.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">You Decide</h3>
              <p className="text-sm text-gray-500">
                Clear recommendations by use case, so you pick the tool that
                fits your specific business — not someone else&apos;s.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Disclosure */}
      <section className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          Transparency First
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed">
          Some links on this site are affiliate links, meaning we may earn a
          small commission if you sign up through our link — at no extra cost to
          you. This helps us keep the site running and comparisons up to date.
          Our reviews and recommendations are always based on our honest
          analysis, never on who pays the most.
        </p>
      </section>
    </>
  );
}
