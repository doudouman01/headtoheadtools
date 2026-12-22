import type { Metadata } from "next";
import Link from "next/link";
import ArticleSchema from "@/components/ArticleSchema";
import ArticleExtras from "@/components/ArticleExtras";
import CtaButton from "@/components/CtaButton";
import { getAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Pixpa vs SmugMug (2026): Best Portfolio & Gallery for Photographers",
  description: "Pixpa vs SmugMug compared for photographers. Pricing, storage, print sales, commissions and which platform fits your photography workflow.",
  alternates: getAlternates("/photographers/pixpa-vs-smugmug"),
};

export default function PixpaVsSmugMugPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6">
      <ArticleSchema title="Pixpa vs SmugMug (2026): Best Portfolio & Gallery for Photographers" description="Pixpa vs SmugMug compared for photographers." url="https://www.headtoheadtools.com/photographers/pixpa-vs-smugmug" datePublished="2026-12-20" dateModified="2026-12-20" />
      <nav className="pt-6 pb-2 text-sm text-gray-400"><Link href="/" className="hover:text-blue-600">Home</Link><span className="mx-2">/</span><Link href="/photographers" className="hover:text-blue-600">Photographers</Link><span className="mx-2">/</span><span className="text-gray-600">Pixpa vs SmugMug</span></nav>
      <header className="py-8 border-b border-gray-100">
        <span className="inline-block text-xs font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full mb-4">⚔️ Head-to-Head Comparison</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">Pixpa vs SmugMug for Photographers (2026)</h1>
        <p className="mt-3 text-lg text-gray-500">The all-in-one portfolio builder versus the archive-first gallery platform. Storage, print sales, commissions and pricing compared for professional photographers.</p>
        <div className="mt-4 text-xs text-gray-400">Last updated: December 2026 · 10 min read</div>
      </header>
      <section className="my-10 bg-amber-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-amber-900 mb-3">⚡ Quick Verdict</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-5 border border-amber-100">
            <h3 className="font-bold text-gray-900">Choose Pixpa if...</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You want website + galleries + store in one platform</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Zero commission on print sales matters to you</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You clear galleries seasonally and need a blog</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> Budget: $192/yr vs SmugMug Pro at $444/yr</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-5 border border-amber-100">
            <h3 className="font-bold text-gray-900">Choose SmugMug if...</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You keep a full lifetime archive of client work</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You edit in Lightroom and want a direct plugin</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You need RAW file backup with SmugMug Source</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You want automatic sales tax calculation</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Side-by-Side Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead><tr className="bg-gray-50"><th className="text-left p-4 font-semibold text-gray-700 border-b-2 border-gray-200">Feature</th><th className="text-center p-4 font-semibold border-b-2 border-gray-200">Pixpa</th><th className="text-center p-4 font-semibold border-b-2 border-gray-200">SmugMug</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              <tr><td className="p-4 font-medium text-gray-900">Pro Plan (yearly)</td><td className="p-4 text-center text-green-700 font-medium">$192/yr (Professional)</td><td className="p-4 text-center">$444/yr (Pro)</td></tr>
              <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Storage</td><td className="p-4 text-center">25 GB (add-ons available)</td><td className="p-4 text-center text-green-700 font-medium">Unlimited JPEGs</td></tr>
              <tr><td className="p-4 font-medium text-gray-900">Commission on Print Sales</td><td className="p-4 text-center text-green-700 font-medium">0%</td><td className="p-4 text-center">15% of markup</td></tr>
              <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Client Proofing</td><td className="p-4 text-center text-green-700 font-medium">Every plan</td><td className="p-4 text-center">Pro only ($444/yr)</td></tr>
              <tr><td className="p-4 font-medium text-gray-900">Print Labs</td><td className="p-4 text-center">WHCC + email orders</td><td className="p-4 text-center text-green-700 font-medium">Bay Photo, WHCC, Loxley, Fujifilm</td></tr>
              <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Lightroom Plugin</td><td className="p-4 text-center">Not available</td><td className="p-4 text-center text-green-700 font-medium">Every plan</td></tr>
              <tr><td className="p-4 font-medium text-gray-900">RAW Backup</td><td className="p-4 text-center">Not supported</td><td className="p-4 text-center text-green-700 font-medium">Source: $10/mo for 1 TB</td></tr>
              <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Blog</td><td className="p-4 text-center text-green-700 font-medium">Built-in</td><td className="p-4 text-center">Not included</td></tr>
              <tr><td className="p-4 font-medium text-gray-900">Online Store</td><td className="p-4 text-center text-green-700 font-medium">Built-in (0% commission)</td><td className="p-4 text-center">Not included</td></tr>
              <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Sales Tax</td><td className="p-4 text-center">Manual setup</td><td className="p-4 text-center text-green-700 font-medium">Automatic (Portfolio+)</td></tr>
              <tr><td className="p-4 font-medium text-gray-900">Refund Policy</td><td className="p-4 text-center text-green-700 font-medium">30 days</td><td className="p-4 text-center">Non-refundable</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Pricing in Practice</h2>
        <p className="text-gray-600 mb-4">A photographer with a website, client galleries and print sales pays $192/year on Pixpa Professional. The equivalent on SmugMug is Pro at $444/year. That is a $252/year difference. SmugMug includes unlimited JPEG storage, which matters if you keep a lifetime archive. Pixpa Professional includes 25 GB, with add-ons up to unlimited storage at $28.80/month.</p>
        <p className="text-gray-600 mb-4">SmugMug keeps 15% of your print markup. On a $50 markup, that is $7.50 per sale. At 100 print sales per year, SmugMug takes $750 in commission on top of the subscription. Pixpa takes nothing.</p>
      </section>
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Who Should Choose What</h2>
        <div className="bg-gray-900 rounded-2xl p-6 sm:p-8 my-8">
          <p className="text-gray-300 leading-relaxed"><strong className="text-white">Our recommendation:</strong> If you run a seasonal photography business and clear galleries after delivery, Pixpa gives you everything you need at less than half the price. If you are a volume shooter who keeps every image forever and prints through multiple labs, SmugMug&apos;s unlimited storage and lab partnerships justify the premium.</p>
        </div>
      </section>
      <section className="my-10 pb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div><h3 className="font-semibold text-gray-900 mb-1">Is SmugMug worth $444/year?</h3><p className="text-sm text-gray-600">If unlimited JPEG storage, Lightroom integration, and RAW backup are essential to your workflow, yes. If you clear galleries seasonally, the unlimited storage is wasted and Pixpa is the better value.</p></div>
          <div><h3 className="font-semibold text-gray-900 mb-1">Does Pixpa have a Lightroom plugin?</h3><p className="text-sm text-gray-600">No. SmugMug integrates directly with Lightroom on every plan. If your workflow depends on publishing from Lightroom, this is a meaningful advantage for SmugMug.</p></div>
          <div><h3 className="font-semibold text-gray-900 mb-1">Which is better for print sales?</h3><p className="text-sm text-gray-600">SmugMug offers more lab partners (Bay Photo, WHCC, Loxley Colour, Fujifilm) but takes 15% of your markup. Pixpa connects to WHCC with zero commission. For high-volume sellers, Pixpa saves more money despite fewer lab options.</p></div>
          <div><h3 className="font-semibold text-gray-900 mb-1">Can I use both?</h3><p className="text-sm text-gray-600">Some photographers use SmugMug for archival storage and print sales, and Pixpa for their client-facing website and galleries. This costs more but gives you the best of both platforms.</p></div>
        </div>
      </section>
      <section className="my-10 flex flex-wrap gap-4 justify-center">
        <CtaButton label="Try Pixpa" href="https://www.pixpa.com?via=xavier-86779e" color="indigo" />
        <CtaButton label="Try SmugMug" href="https://www.smugmug.com" color="gray" />
      </section>
      {/* Pixpa recommendation */}
      <section className="my-10 p-6 bg-indigo-50 border border-indigo-200 rounded-xl">
        <h3 className="text-lg font-bold text-gray-900 mb-2">Also worth a look: Pixpa</h3>
        <p className="text-sm text-gray-700 mb-3">Pixpa is a portfolio website builder for photographers, artists and designers, with client galleries and an online store in one platform.</p>
        <a href="https://www.pixpa.com?via=xavier-86779e" target="_blank" rel="noopener sponsored" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">Visit Pixpa →</a>
        <p className="text-xs text-gray-400 mt-2">Affiliate link: we may earn a commission at no extra cost to you.</p>
      </section>
      <ArticleExtras url="https://www.headtoheadtools.com/photographers/pixpa-vs-smugmug" title="Pixpa vs SmugMug" />
      <div className="border-t border-gray-100 py-6 mb-10"><p className="text-xs text-gray-400"><strong>Disclosure:</strong> This article contains affiliate links. If you sign up through our links, we may earn a commission at no additional cost to you. This does not influence our comparisons. Prices verified on pixpa.com and smugmug.com in December 2026. <Link href="/disclosure" className="underline hover:text-gray-600">Read our full affiliate disclosure.</Link></p></div>
    </article>
  );
}
