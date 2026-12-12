import type { Metadata } from "next";
import { getAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about HeadToHeadTools — who we are and why we build honest SaaS comparisons for professionals.",
  alternates: getAlternates("/about"),
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        About HeadToHeadTools
      </h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-600">
        <p>
          HeadToHeadTools was built out of frustration. Every time we needed to
          pick a software tool for a specific business, the top Google results
          were either sponsored lists, generic roundups, or blog posts that
          clearly hadn&apos;t tested the products.
        </p>
        <p>
          We decided to do it differently. Every comparison on this site is
          built around a specific industry and a specific use case. We
          don&apos;t compare &ldquo;the 50 best CRMs&rdquo; — we compare the
          5 CRMs that actually matter for therapists, or the 7 POS systems
          that restaurant owners are really choosing between.
        </p>
        <p>
          Our methodology is straightforward: we research features, pricing,
          user reviews, and industry-specific requirements. We organize
          everything into clear, honest comparisons — including the downsides
          of each tool — so you can make an informed decision in minutes, not
          hours.
        </p>
        <p>
          <strong>Our promise:</strong> we will never rank a tool higher
          because they pay more. If a tool is the best fit for your use case,
          it goes to the top — whether they have an affiliate program or not.
        </p>
      </div>
    </div>
  );
}
