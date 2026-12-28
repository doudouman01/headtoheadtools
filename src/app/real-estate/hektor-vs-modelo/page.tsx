import type { Metadata } from "next";
import Link from "next/link";
import ArticleSchema from "@/components/ArticleSchema";
import ArticleExtras from "@/components/ArticleExtras";
import { getAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Hektor vs Modelo (2027): Independent Agency vs Mandataire Network Software",
  description:
    "Hektor vs Modelo (ex-Netty) compared: pricing, features, and which French real estate CRM fits independent agencies vs mandataire networks.",
  alternates: getAlternates("/real-estate/hektor-vs-modelo"),
};

export default function HektorVsModeloPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6">
      <ArticleSchema
        title="Hektor vs Modelo (2027): Independent Agency vs Mandataire Network Software"
        description="Hektor vs Modelo (ex-Netty) compared: pricing, features, and which French real estate CRM fits independent agencies vs mandataire networks."
        url="https://www.headtoheadtools.com/real-estate/hektor-vs-modelo"
        datePublished="2026-12-27"
        dateModified="2026-12-27"
      />
      <nav className="pt-6 pb-2 text-sm text-gray-400">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/real-estate" className="hover:text-blue-600">Real Estate</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-600">Hektor vs Modelo</span>
      </nav>

      <header className="pb-8 border-b border-gray-200">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
          Hektor vs Modelo (2027): Transparent Pricing vs Network-Scale Software
        </h1>
        <p className="mt-3 text-lg text-gray-600">
          La Boite Immo&apos;s independent agency leader versus Septeo&apos;s multi-brand platform built for mandataire networks. Two different philosophies for French real estate.
        </p>
        <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
          <span>December 2026</span>
          <span>·</span>
          <span>11 min read</span>
        </div>
      </header>

      <section className="mt-10 space-y-4 text-gray-700 leading-relaxed">
        <p>
          French real estate software is dominated by two distinct approaches. <strong>Hektor</strong>, by La Boite Immo, is built for independent agencies: a clear starting price, a focused feature set, and a massive installed base of 8,000+ agencies across France. <strong>Modelo</strong>, by Septeo (formerly known as Netty, later merged with Rodacom), targets mandataire networks and multi-office structures: think Keller Williams France, eXp France, and similar organizations that need to manage hundreds of agents under one platform.
        </p>
        <p>
          The choice between them is less about features and more about <em>how you work</em>. An independent agency in Lyon with 3-5 agents has fundamentally different needs than a mandataire network with 200+ independent agents spread across the country. This comparison breaks down where each platform excels and which model fits your business.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left p-3 font-semibold text-gray-700 border-b">Feature</th>
                <th className="text-left p-3 font-semibold text-gray-700 border-b">Hektor</th>
                <th className="text-left p-3 font-semibold text-gray-700 border-b">Modelo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr><td className="p-3 font-medium">Starting Price</td><td className="p-3">From 79 EUR HT/month</td><td className="p-3">Custom quote only</td></tr>
              <tr className="bg-gray-50"><td className="p-3 font-medium">Pricing Model</td><td className="p-3">Published base + quote for extras</td><td className="p-3">Per-user + per-lot, fully custom</td></tr>
              <tr><td className="p-3 font-medium">Target Market</td><td className="p-3">Independent agencies (1-15 agents)</td><td className="p-3">Networks, franchises, multi-office</td></tr>
              <tr className="bg-gray-50"><td className="p-3 font-medium">Formerly Known As</td><td className="p-3">Always Hektor</td><td className="p-3">Netty + Rodacom (merged by Septeo)</td></tr>
              <tr><td className="p-3 font-medium">Multi-Activity</td><td className="p-3">Transaction focused</td><td className="p-3">Transaction + property mgmt + syndic</td></tr>
              <tr className="bg-gray-50"><td className="p-3 font-medium">Portal Syndication</td><td className="p-3">Major French portals</td><td className="p-3">Major French portals + network sharing</td></tr>
              <tr><td className="p-3 font-medium">Network Management</td><td className="p-3">Not designed for networks</td><td className="p-3">Built-in network/franchise management</td></tr>
              <tr className="bg-gray-50"><td className="p-3 font-medium">Mobile App</td><td className="p-3">Yes</td><td className="p-3">Yes</td></tr>
              <tr><td className="p-3 font-medium">Free Trial</td><td className="p-3">No (demo only)</td><td className="p-3">Free trial available</td></tr>
              <tr className="bg-gray-50"><td className="p-3 font-medium">E-Signature</td><td className="p-3">Interkab Solutions</td><td className="p-3">Integrated</td></tr>
              <tr><td className="p-3 font-medium">Company</td><td className="p-3">La Boite Immo (Hyeres)</td><td className="p-3">Septeo (Strasbourg)</td></tr>
              <tr className="bg-gray-50"><td className="p-3 font-medium">User Reviews</td><td className="p-3">Generally positive</td><td className="p-3">Mixed (email issues reported mid-2026)</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 space-y-4 text-gray-700 leading-relaxed">
        <h2 className="text-2xl font-bold text-gray-900">Hektor: Built for the Independent Agency</h2>
        <p>
          Hektor is what most independent French real estate agencies think of when they think &quot;logiciel immobilier.&quot; La Boite Immo, based in Hyeres, has built a platform that starts at 79 EUR HT/month and covers the full transaction cycle: property management, automatic buyer-property matching, portal syndication, mandate tracking, and regulatory compliance.
        </p>
        <p>
          Where Hektor shines is simplicity and focus. It is a transaction management tool for agencies that sell properties. It does not try to be a property management platform, a syndic tool, or a franchise management system. For the typical French agency with a handful of agents, this focused approach means less complexity and faster onboarding.
        </p>
        <h3 className="text-xl font-semibold text-gray-900 mt-6">Hektor Strengths</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Published starting price:</strong> 79 EUR HT/month is a real number, rare in this market</li>
          <li><strong>8,000+ agencies:</strong> the largest installed base means frequent updates and a mature product</li>
          <li><strong>Simple and focused:</strong> transaction management without unnecessary complexity</li>
          <li><strong>Strong compliance:</strong> carte T, registre des mandats, Alur law, diagnostics</li>
          <li><strong>Ecosystem:</strong> Interkab Solutions adds e-signatures, estimation tools, and optimization</li>
        </ul>
        <h3 className="text-xl font-semibold text-gray-900 mt-6">Hektor Limitations</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>No network management:</strong> not built for mandataire or franchise structures</li>
          <li><strong>Transaction only:</strong> no property management or syndic modules</li>
          <li><strong>No free trial:</strong> demo booking required</li>
          <li><strong>Quote needed for full pricing:</strong> base price is published, but extras require a custom quote</li>
        </ul>
      </section>

      <section className="mt-12 space-y-4 text-gray-700 leading-relaxed">
        <h2 className="text-2xl font-bold text-gray-900">Modelo by Septeo: The Network-Scale Platform</h2>
        <p>
          Modelo is the real estate CRM brand of Septeo, a Strasbourg-based tech group that acquired and merged Netty and Rodacom to create a comprehensive multi-activity platform. While Hektor focuses on independent transaction agencies, Modelo covers transaction, property management (gestion locative), and syndic activities, making it the natural fit for organizations that operate across multiple real estate verticals.
        </p>
        <p>
          Modelo&apos;s real strength is network management. Mandataire networks like Keller Williams France and eXp France need a platform that can onboard hundreds of independent agents, track their activity, manage commission splits, and ensure brand consistency across the network. Modelo is built for exactly this, with per-user and per-lot pricing that scales with the organization.
        </p>
        <h3 className="text-xl font-semibold text-gray-900 mt-6">Modelo Strengths</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Multi-activity:</strong> transaction, property management, and syndic in one platform</li>
          <li><strong>Network management:</strong> purpose-built for mandataire networks and franchises</li>
          <li><strong>Scalable pricing:</strong> per-user and per-lot model suits large organizations</li>
          <li><strong>Free trial available:</strong> unlike most French competitors</li>
          <li><strong>Heritage:</strong> built on years of Netty and Rodacom development</li>
        </ul>
        <h3 className="text-xl font-semibold text-gray-900 mt-6">Modelo Limitations</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>No published pricing:</strong> everything is custom quote, making budget planning difficult</li>
          <li><strong>Recent reliability issues:</strong> user reviews from mid-2026 report email delivery problems lasting several weeks</li>
          <li><strong>Complexity:</strong> the multi-activity approach means a steeper learning curve for simple transaction agencies</li>
          <li><strong>Post-merger transition:</strong> the Netty-to-Modelo rebrand has caused some confusion in the market</li>
        </ul>
      </section>

      <section className="mt-12 space-y-6 text-gray-700 leading-relaxed">
        <h2 className="text-2xl font-bold text-gray-900">Head-to-Head: 5 Key Criteria</h2>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">1. Pricing Transparency</h3>
          <p className="mt-2">Hektor publishes its starting price (79 EUR HT/month), giving agencies a baseline before engaging with sales. Modelo operates entirely on custom quotes, with pricing that depends on user count, lot count, and selected modules. For budget planning, Hektor is significantly more transparent. <strong>Edge: Hektor</strong>.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">2. Target Market Fit</h3>
          <p className="mt-2">This is the core differentiator. Hektor is built for independent agencies with 1-15 agents. Modelo is built for networks with 50+ agents, multi-office structures, and organizations that combine transaction with property management. Neither is better in absolute terms; it depends on your business model. <strong>Edge: depends on your structure</strong>.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">3. Feature Breadth</h3>
          <p className="mt-2">Modelo covers more ground: transaction, gestion locative, and syndic in one platform. Hektor focuses exclusively on transaction management. For a pure transaction agency, Hektor&apos;s focus is an advantage (less clutter). For a multi-activity firm, Modelo saves you from juggling multiple tools. <strong>Edge: Modelo for multi-activity, Hektor for focused transaction work</strong>.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">4. Reliability &amp; Reputation</h3>
          <p className="mt-2">Hektor benefits from a stable product with consistently positive user reviews. Modelo has faced turbulence: the Netty-to-Modelo rebrand, the Septeo acquisition integration, and email delivery issues reported by multiple users in mid-2026. For risk-averse agencies, Hektor is the safer bet right now. <strong>Edge: Hektor</strong>.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">5. Scalability</h3>
          <p className="mt-2">Modelo is built to scale: its per-user/per-lot pricing model, network management tools, and multi-activity support make it the natural choice for growing organizations. Hektor can handle growth within a single office but is not designed for franchise or network-level operations. <strong>Edge: Modelo</strong>.</p>
        </div>
      </section>

      <section className="mt-12 space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Final Verdict</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="font-bold text-lg text-blue-900 mb-3">🏠 Choose Hektor if:</h3>
            <ul className="space-y-2 text-blue-800 text-sm">
              <li>You are an independent agency focused on transactions</li>
              <li>You want a published starting price and a focused tool</li>
              <li>You value stability and a large user community</li>
              <li>You have 1-15 agents in one or two offices</li>
            </ul>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
            <h3 className="font-bold text-lg text-purple-900 mb-3">🔗 Choose Modelo if:</h3>
            <ul className="space-y-2 text-purple-800 text-sm">
              <li>You run a mandataire network or franchise</li>
              <li>You need transaction + property management + syndic</li>
              <li>You manage 50+ agents across multiple locations</li>
              <li>Scalability and network management are priorities</li>
            </ul>
          </div>
        </div>
        <p className="text-gray-700 mt-4">
          For the standard independent agency, <strong>Hektor is the market-proven default</strong>. For mandataire networks and multi-activity organizations, <strong>Modelo is the specialized platform</strong> built for that model, though recent reliability concerns are worth monitoring.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900">What happened to Netty?</h3>
            <p className="mt-1 text-gray-600">Netty was acquired by Septeo and merged with Rodacom to form Modelo. The transition happened gradually, and some older references still use the Netty name. The product is now called Modelo Office.</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Can Hektor handle a mandataire network?</h3>
            <p className="mt-1 text-gray-600">Hektor is not designed for network-level management. It lacks the multi-tier commission tracking, network-wide reporting, and franchise management tools that mandataire networks need. For that use case, Modelo or a dedicated franchise platform is better suited.</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Is Modelo more expensive than Hektor?</h3>
            <p className="mt-1 text-gray-600">It depends on your configuration. Modelo uses per-user and per-lot pricing, so a large network pays more in absolute terms but potentially less per agent. Hektor starts at 79 EUR HT/month. Without a Modelo quote, direct price comparison is impossible.</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Are the email issues with Modelo resolved?</h3>
            <p className="mt-1 text-gray-600">Multiple user reviews from June 2026 reported email delivery failures lasting several weeks. Contact Septeo directly for the current status of their email infrastructure.</p>
          </div>
        </div>
      </section>

      <ArticleExtras url="https://www.headtoheadtools.com/real-estate/hektor-vs-modelo" title="Hektor vs Modelo" />
    </article>
  );
}
