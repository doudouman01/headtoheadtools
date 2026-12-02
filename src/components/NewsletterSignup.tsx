"use client";
import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 sm:p-8 text-center">
        <p className="text-green-800 font-semibold">✅ Thanks for subscribing!</p>
        <p className="text-green-600 text-sm mt-1">We&apos;ll send you our best comparisons and deals.</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 sm:p-8 text-white">
      <h3 className="text-lg font-bold mb-1">📬 Get the best SaaS deals</h3>
      <p className="text-blue-100 text-sm mb-4">New comparisons, exclusive discounts, and tool recommendations — straight to your inbox.</p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required className="flex-1 px-4 py-2.5 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50" />
        <button type="submit" className="px-6 py-2.5 bg-white text-blue-700 font-semibold text-sm rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap">Subscribe Free</button>
      </form>
      <p className="text-blue-200 text-xs mt-3">No spam, unsubscribe anytime.</p>
    </div>
  );
}
