import type { Metadata } from "next";
import Link from "next/link";
import ArticleSchema from "@/components/ArticleSchema";
import ArticleExtras from "@/components/ArticleExtras";
import { getAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: "Jane App vs TherapyNotes (2026): Allied Health vs Therapy Focus",
  description:
    "Compare Jane App and TherapyNotes on EHR, scheduling, billing, and telehealth for allied health and mental health practices.",
  alternates: getAlternates("/telehealth/jane-vs-therapynotes"),
};

export default function JaneVsTherapyNotesPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6">
      <ArticleSchema
        title="Jane App vs TherapyNotes (2026): Allied Health vs Therapy Focus"
        description="Compare Jane App and TherapyNotes on EHR, scheduling, billing, and telehealth for allied health and mental health practices."
        url="https://www.headtoheadtools.com/telehealth/jane-vs-therapynotes"
        datePublished="2026-12-11"
        dateModified="2026-12-11"
      />
      {/* Breadcrumb */}
      <nav className="pt-6 pb-2 text-sm text-gray-400">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/telehealth" className="hover:text-blue-600">Telehealth &amp; Practice</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-600">Jane App vs TherapyNotes</span>
      </nav>

      {/* Header */}
      <header className="py-8 border-b border-gray-100">
        <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4">
          ⚔️ Head-to-Head Comparison
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
          Jane App vs TherapyNotes (2026)
        </h1>
        <p className="mt-3 text-lg text-gray-500">
          The versatile allied health platform versus the mental health specialist.
          We compare EHR features, scheduling, billing, telehealth, and pricing
          to help healthcare providers find their ideal practice management tool.
        </p>
        <div className="mt-4 flex items-center gap-4 text-xs text-gray-400">
          <span>Last updated: December 2026</span>
          <span>·</span>
          <span>11 min read</span>
        </div>
      </header>

      {/* Quick Verdict */}
      <section className="my-10 bg-blue-50 border border-blue-200 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-bold text-blue-900 mb-3">⚡ Quick Verdict</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-5 border border-blue-100">
            <div className="text-2xl mb-2">🩺</div>
            <h3 className="font-bold text-gray-900">Choose Jane App if...</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You run an allied health practice (PT, chiro, massage)</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You want beautiful scheduling and online booking</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You need multi-discipline support in one clinic</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You are based in Canada and need Canadian billing</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-5 border border-blue-100">
            <div className="text-2xl mb-2">🧠</div>
            <h3 className="font-bold text-gray-900">Choose TherapyNotes if...</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-gray-600">
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You are a therapist or mental health provider</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You need therapy-specific documentation templates</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You want robust insurance billing and claims</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-0.5">✓</span> You value focused simplicity over broad features</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Side-by-Side Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left p-4 font-semibold text-gray-700 border-b-2 border-gray-200">Feature</th>
                <th className="text-center p-4 font-semibold text-gray-700 border-b-2 border-gray-200">🩺 Jane App</th>
                <th className="text-center p-4 font-semibold text-gray-700 border-b-2 border-gray-200">🧠 TherapyNotes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr><td className="p-4 font-medium text-gray-900">Starting Price</td><td className="p-4 text-center">$54/month (Base)</td><td className="p-4 text-center text-green-700 font-medium">$49/month (solo)</td></tr>
              <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Target Audience</td><td className="p-4 text-center text-green-700 font-medium">Allied health (PT, OT, chiro, massage, etc.)</td><td className="p-4 text-center">Mental health (therapy, counseling, psychiatry)</td></tr>
              <tr><td className="p-4 font-medium text-gray-900">Online Booking</td><td className="p-4 text-center text-green-700 font-medium">Beautiful, branded booking site</td><td className="p-4 text-center">Basic client portal booking</td></tr>
              <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Documentation</td><td className="p-4 text-center text-green-700 font-medium">Multi-discipline chart templates</td><td className="p-4 text-center text-green-700 font-medium">Therapy-specific (DAP, SOAP, etc.)</td></tr>
              <tr><td className="p-4 font-medium text-gray-900">Insurance Billing</td><td className="p-4 text-center">US + Canadian billing</td><td className="p-4 text-center text-green-700 font-medium">Advanced US billing, ERA/EOB</td></tr>
              <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Telehealth</td><td className="p-4 text-center text-green-700 font-medium">Built-in, HIPAA/PIPEDA compliant</td><td className="p-4 text-center text-green-700 font-medium">Built-in, HIPAA compliant</td></tr>
              <tr><td className="p-4 font-medium text-gray-900">Intake Forms</td><td className="p-4 text-center text-green-700 font-medium">Customizable online forms</td><td className="p-4 text-center">Standard intake forms</td></tr>
              <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Treatment Plans</td><td className="p-4 text-center">Basic treatment tracking</td><td className="p-4 text-center text-green-700 font-medium">Wiley treatment plans (add-on)</td></tr>
              <tr><td className="p-4 font-medium text-gray-900">Multi-Discipline</td><td className="p-4 text-center text-green-700 font-medium">Yes, any allied health type</td><td className="p-4 text-center">Mental health focused</td></tr>
              <tr className="bg-gray-50/50"><td className="p-4 font-medium text-gray-900">Best For</td><td className="p-4 text-center font-medium">Multi-discipline clinics</td><td className="p-4 text-center font-medium">Mental health solo/group</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Review Sections */}
      <section className="my-10 space-y-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Pricing Structure</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Jane App&apos;s Base plan at $54/month covers one practitioner and includes scheduling, charting, online booking, and basic billing. The Insurance plan at $79/month adds insurance claim submission. The Corporate plan at $99/month is designed for multi-location clinics. Additional practitioners cost $15-35/month each depending on the plan. Jane also charges a small per-transaction fee for online payments.
          </p>
          <p className="text-gray-600 leading-relaxed">
            TherapyNotes starts at $49/month for solo practitioners, which includes scheduling, documentation, billing, and telehealth. Each additional therapist costs $30/month, and interns are $15/month. Insurance billing is included in the base price, which is a significant advantage over Jane&apos;s pricing structure. TherapyNotes offers a 30-day free trial, giving providers ample time to evaluate the platform with real patient data.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Scheduling &amp; Patient Experience</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Jane App&apos;s scheduling is one of its standout features. The online booking page is beautifully designed, fully branded to your practice, and supports multi-practitioner, multi-location, and multi-service booking. Patients can select a service type, choose a practitioner, pick a time, and complete intake forms all in one flow. The calendar view for staff is color-coded, supports drag-and-drop rescheduling, and handles waitlists and recurring appointments with ease.
          </p>
          <p className="text-gray-600 leading-relaxed">
            TherapyNotes provides a functional scheduling system with a client portal for booking, automated appointment reminders, and calendar synchronization. While it handles scheduling well, the booking experience is more utilitarian than Jane&apos;s. For mental health providers, the simplicity is often preferred — patients do not need a flashy booking page, they need a straightforward way to schedule their next appointment.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Clinical Documentation</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Jane App offers flexible chart templates that can be customized for any discipline: physiotherapy assessments, chiropractic SOAP notes, massage therapy notes, naturopathic intake forms, and more. The charting system supports custom fields, body diagrams, range-of-motion tracking, and exercise prescription. For multi-discipline clinics where physiotherapists, chiropractors, and massage therapists share the same system, Jane&apos;s versatility is unmatched.
          </p>
          <p className="text-gray-600 leading-relaxed">
            TherapyNotes is purpose-built for mental health documentation. It includes pre-built templates for DAP notes, SOAP notes, biopsychosocial assessments, and treatment plans. The optional Wiley Practice Planners integration provides thousands of evidence-based treatment objectives and interventions. For therapists and counselors, TherapyNotes&apos;s templates align with mental health documentation standards and reduce the time spent on notes.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Who Should Pick What</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-3">🩺 Jane App is better for:</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Physiotherapy, chiropractic, and massage practices</li>
                <li>• Multi-discipline clinics under one roof</li>
                <li>• Canadian practices needing provincial billing</li>
                <li>• Clinics wanting beautiful online booking</li>
                <li>• Practices needing custom chart templates</li>
              </ul>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-3">🧠 TherapyNotes is better for:</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Therapists, psychologists, and psychiatrists</li>
                <li>• Solo or group mental health practices</li>
                <li>• Providers needing strong US insurance billing</li>
                <li>• Practices wanting Wiley treatment plan integration</li>
                <li>• Mental health providers who value simplicity</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final Verdict */}
      <section className="my-10 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl p-6 sm:p-8">
        <h2 className="text-xl font-bold mb-3">Our Verdict</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Jane App and TherapyNotes are both excellent practice management platforms, but they serve different healthcare disciplines. Jane App&apos;s multi-discipline flexibility and beautiful booking experience make it the top choice for allied health clinics. TherapyNotes&apos;s focused mental health documentation and robust insurance billing make it the go-to for therapists and counselors.
        </p>
        <p className="text-gray-300 leading-relaxed">
          <strong className="text-white">Our recommendation:</strong> Choose Jane App if you run an allied health or multi-discipline practice and want the best scheduling experience. Choose TherapyNotes if you are a mental health provider who needs therapy-specific documentation and streamlined insurance billing.
        </p>
      </section>

      {/* FAQ */}
      <section className="my-10 pb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Can therapists use Jane App?</h3>
            <p className="text-sm text-gray-600">Yes. Jane App supports mental health providers and includes therapy-relevant features. However, TherapyNotes offers more specialized mental health documentation templates and Wiley treatment plan integration that therapists may find more valuable for their specific workflow.</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Does TherapyNotes work for non-therapy practices?</h3>
            <p className="text-sm text-gray-600">TherapyNotes is specifically designed for mental health and behavioral health providers. While technically usable for other disciplines, its templates, billing codes, and workflow are optimized for therapy practices. Allied health providers will find Jane App or other platforms more suitable.</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Which handles Canadian billing better?</h3>
            <p className="text-sm text-gray-600">Jane App is a Canadian company and offers robust Canadian provincial billing support, including direct billing to insurance companies. TherapyNotes is US-focused and does not support Canadian provincial insurance billing natively.</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">What about SimplePractice as an alternative?</h3>
            <p className="text-sm text-gray-600">SimplePractice is another popular all-in-one platform, particularly strong for therapists. It offers a broader feature set than TherapyNotes but at a higher price. We cover it in our Doxy.me vs SimplePractice comparison.</p>
          </div>
        </div>
      </section>

      {/* Disclosure */}
      <ArticleExtras url="https://www.headtoheadtools.com/telehealth/jane-vs-therapynotes" title="Jane App vs TherapyNotes" />
      <div className="border-t border-gray-100 py-6 mb-10">
        <p className="text-xs text-gray-400 leading-relaxed">
          <strong>Disclosure:</strong> This article may contain affiliate links.
          If you sign up for a product through one of our links, we may earn a
          commission at no additional cost to you. This does not influence our
          rankings or recommendations.{" "}
          <Link href="/disclosure" className="underline hover:text-gray-600">
            Read our full affiliate disclosure.
          </Link>
        </p>
      </div>
    </article>
  );
}
