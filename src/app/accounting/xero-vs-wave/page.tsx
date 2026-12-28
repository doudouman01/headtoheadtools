import type { Metadata } from "next";
import Link from "next/link";
import ArticleSchema from "@/components/ArticleSchema";
import ArticleExtras from "@/components/ArticleExtras";
import { getAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Xero vs Wave (2027): Premium Cloud vs Free Accounting Compared",
  description: "Xero vs Wave compared: pricing, free plan, invoicing, bank feeds, and reporting for small businesses.",
  alternates: getAlternates("/accounting/xero-vs-wave"),
};

export default function XeroVsWavePage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6">
      <ArticleSchema title="Xero vs Wave (2027): Premium Cloud vs Free Accounting Compared" description="Xero vs Wave compared: pricing, free plan, invoicing, bank feeds, and reporting for small businesses." url="https://www.headtoheadtools.com/accounting/xero-vs-wave" datePublished="2026-12-28" dateModified="2026-12-28" />
      <nav className="pt-6 pb-2 text-sm text-gray-400"><Link href="/" className="hover:text-blue-600">Home</Link><span className="mx-2">/</span><Link href="/accounting" className="hover:text-blue-600">Accounting</Link><span className="mx-2">/</span><span className="text-gray-600">Xero vs Wave</span></nav>
      <header className="py-8 border-b border-gray-100">
        <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4">&#x2694;&#xFE0F; Head-to-Head Comparison</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">Xero vs Wave (2027)</h1>
        <p className="mt-3 text-lg text-gray-500">Premium international cloud accounting vs 100% free bookkeeping &mdash; when to stay free and when to upgrade to a paid platform.</p>
        <div className="mt-4 flex items-center gap-4 text-xs text-gray-400"><span>Last updated: December 2026</span><span>&middot;</span><span>12 min read</span></div>
      </header>

      <section className="my-10 bg-blue-50 border border-blue-200 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-blue-900 mb-3">&#x26A1; Quick Verdict</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-5 border border-blue-100"><div className="text-2xl mb-2">&#x1F30F;</div><h3 className="font-bold text-gray-900">Choose Xero if...</h3><ul className="mt-2 space-y-1.5 text-sm text-gray-600"><li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#x2713;</span> You need unlimited users on every plan</li><li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#x2713;</span> You want 1,000+ integrations</li><li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#x2713;</span> You need multi-currency and projects</li><li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#x2713;</span> You operate in UK, Australia, or NZ</li></ul></div>
          <div className="bg-white rounded-xl p-5 border border-blue-100"><div className="text-2xl mb-2">&#x1F30A;</div><h3 className="font-bold text-gray-900">Choose Wave if...</h3><ul className="mt-2 space-y-1.5 text-sm text-gray-600"><li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#x2713;</span> You are a micro-business or solo entrepreneur</li><li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#x2713;</span> You cannot justify any monthly software cost</li><li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#x2713;</span> You need basic invoicing and expense tracking</li><li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">&#x2713;</span> You are US or Canada based</li></ul></div>
        </div>
      </section>

      <section className="my-10"><h2 className="text-2xl font-bold text-gray-900 mb-6">Side-by-Side Comparison</h2><div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-gray-50"><th className="text-left p-4 font-semibold text-gray-700 border-b-2 border-gray-200">Feature</th><th className="text-center p-4 font-semibold text-gray-700 border-b-2 border-gray-200">&#x1F30F; Xero</th><th className="text-center p-4 font-semibold text-gray-700 border-b-2 border-gray-200">&#x1F30A; Wave</th></tr></thead><tbody className="divide-y divide-gray-100">
        <tr><td className="p-4 font-medium text-gray-900">Starting Price</td><td className="p-4 text-center">$13/mo (Starter)</td><td className="p-4 text-center text-green-700 font-medium">Free (Starter)</td></tr>
        <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Users</td><td className="p-4 text-center text-green-700 font-medium">Unlimited (all plans)</td><td className="p-4 text-center">1 (Starter free)</td></tr>
        <tr><td className="p-4 font-medium text-gray-900">Invoicing</td><td className="p-4 text-center text-green-700 font-medium">Unlimited (Standard+)</td><td className="p-4 text-center text-green-700 font-medium">Unlimited (free)</td></tr>
        <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Bank Feeds</td><td className="p-4 text-center text-green-700 font-medium">All plans</td><td className="p-4 text-center">Pro plan ($16/mo)</td></tr>
        <tr><td className="p-4 font-medium text-gray-900">Multi-Currency</td><td className="p-4 text-center text-green-700 font-medium">Established ($90/mo)</td><td className="p-4 text-center text-red-600">Not available</td></tr>
        <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Integrations</td><td className="p-4 text-center text-green-700 font-medium">1,000+</td><td className="p-4 text-center">Limited</td></tr>
        <tr><td className="p-4 font-medium text-gray-900">Reporting</td><td className="p-4 text-center text-green-700 font-medium">55+ reports, budgets</td><td className="p-4 text-center">Basic (P&amp;L, balance sheet)</td></tr>
        <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Availability</td><td className="p-4 text-center text-green-700 font-medium">Global (180+ countries)</td><td className="p-4 text-center">US &amp; Canada only</td></tr>
        <tr><td className="p-4 font-medium text-gray-900">Best For</td><td className="p-4 text-center font-medium">Growing businesses, international</td><td className="p-4 text-center font-medium">Micro-businesses, startups</td></tr>
      </tbody></table></div></section>

      <section className="my-10 space-y-10">
        <div><h2 className="text-2xl font-bold text-gray-900 mb-4">The Free vs Paid Decision</h2><p className="text-gray-600 leading-relaxed mb-4">Wave Starter plan is genuinely free: unlimited invoicing, unlimited receipt scanning, basic bookkeeping, and financial reports at no cost. The catch is that bank feeds (automatic bank transaction import) require the Pro plan at $16/month. For micro-businesses that enter transactions manually or only need invoicing, Wave free is unbeatable.</p><p className="text-gray-600 leading-relaxed">Xero Starter starts at $13/month with limited invoices (20/month) and bills (5/month). The Standard plan at $55/month removes those limits. For the price of Xero Standard, you get unlimited users, unlimited invoices, bank feeds, and project tracking &mdash; features that Wave does not offer even on its paid plan.</p></div>
        <div><h2 className="text-2xl font-bold text-gray-900 mb-4">When to Upgrade from Wave</h2><p className="text-gray-600 leading-relaxed mb-4">Wave works well until you hit one of these walls: you need automatic bank feeds (manual entry takes too long), you want to give your accountant or bookkeeper access (Wave free is single-user), you need multi-currency for international clients, or you need inventory tracking. At that point, the question becomes Xero, QuickBooks, or Zoho Books &mdash; not whether to leave Wave.</p><p className="text-gray-600 leading-relaxed">The practical tipping point is usually around $30K-50K in annual revenue. Below that, the time savings from paid software rarely justify the cost. Above that, manual bookkeeping starts costing more in time than a subscription would cost in money.</p></div>
      </section>

      <section className="my-10 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-6 sm:p-8 border border-cyan-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">&#x1F3AF; Final Verdict</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Wave is the best free accounting software available &mdash; period. For micro-businesses and solo entrepreneurs in the US or Canada who need basic invoicing and bookkeeping, there is no reason to pay for anything else. Xero is the better accounting platform in every other dimension: more features, more integrations, unlimited users, and global availability.</p>
        <p className="text-gray-700 leading-relaxed">Start with Wave. Upgrade to Xero (or QuickBooks or Zoho Books) when your business complexity demands it. That transition point is real but not immediate for most small businesses.</p>
      </section>

      <section className="my-10"><h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ</h2><div className="space-y-4">
        <div className="bg-gray-50 rounded-xl p-5"><h3 className="font-semibold text-gray-900">Is Wave really free or is there a catch?</h3><p className="mt-1 text-gray-600">Wave Starter is genuinely free for invoicing and basic bookkeeping. Wave makes money through payment processing fees (2.9% + $0.60 per credit card transaction) and the Pro plan ($16/month) for bank feeds. There are no ads or data selling.</p></div>
        <div className="bg-gray-50 rounded-xl p-5"><h3 className="font-semibold text-gray-900">Is Wave available outside the US?</h3><p className="mt-1 text-gray-600">Wave is available in the US and Canada only. If you are outside North America, Xero, Zoho Books (free under $50K revenue), or Sage Accounting are your best options.</p></div>
      </div></section>

      <ArticleExtras url="https://www.headtoheadtools.com/accounting/xero-vs-wave" title="Xero vs Wave (2027)" />
    </article>
  );
}
