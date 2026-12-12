import type { Metadata } from "next";
import { getAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "HeadToHeadTools affiliate disclosure — how we earn revenue and how it affects our recommendations.",
  alternates: getAlternates("/disclosure"),
};

export default function DisclosurePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Affiliate Disclosure
      </h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-600">
        <p>
          HeadToHeadTools.com is an independently operated website that provides
          side-by-side comparisons of software products for various industries.
        </p>
        <p>
          Some of the links on this site are affiliate links. This means that if
          you click on a link and sign up for a product, we may receive a
          commission from the software provider at no additional cost to you.
        </p>
        <p>
          <strong>Our commitment to you:</strong>
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Affiliate relationships never influence our rankings or
            recommendations.
          </li>
          <li>
            We compare tools based on features, pricing, user reviews, and
            real-world performance.
          </li>
          <li>
            We always disclose when a link is an affiliate link.
          </li>
          <li>
            We include tools that do not have affiliate programs when they
            deserve to be in the comparison.
          </li>
        </ul>
        <p>
          This revenue helps us keep the site running, pay for research tools,
          and continue producing high-quality, unbiased comparisons. Thank you
          for supporting our work.
        </p>
      </div>
    </div>
  );
}
