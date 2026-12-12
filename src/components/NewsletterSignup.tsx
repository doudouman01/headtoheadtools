"use client";
import { useState } from "react";

const labels = {
  en: {
    title: "📬 Get the best SaaS deals",
    subtitle: "New comparisons, exclusive discounts, and tool recommendations — straight to your inbox.",
    placeholder: "you@company.com",
    button: "Subscribe Free",
    noSpam: "No spam, unsubscribe anytime.",
    thanks: "✅ Thanks for subscribing!",
    thanksSubtitle: "We'll send you our best comparisons and deals.",
  },
  fr: {
    title: "📬 Recevez les meilleures offres SaaS",
    subtitle: "Nouveaux comparatifs, réductions exclusives et recommandations d'outils — directement dans votre boîte mail.",
    placeholder: "vous@entreprise.com",
    button: "S'abonner gratuitement",
    noSpam: "Pas de spam, désabonnement à tout moment.",
    thanks: "✅ Merci pour votre inscription !",
    thanksSubtitle: "Nous vous enverrons nos meilleurs comparatifs et offres.",
  },
  es: {
    title: "📬 Recibe las mejores ofertas SaaS",
    subtitle: "Nuevos comparativos, descuentos exclusivos y recomendaciones de herramientas — directo a tu bandeja de entrada.",
    placeholder: "tu@empresa.com",
    button: "Suscribirse gratis",
    noSpam: "Sin spam, cancela cuando quieras.",
    thanks: "✅ ¡Gracias por suscribirte!",
    thanksSubtitle: "Te enviaremos nuestros mejores comparativos y ofertas.",
  },
  pt: {
    title: "📬 Receba as melhores ofertas SaaS",
    subtitle: "Novos comparativos, descontos exclusivos e recomendações de ferramentas — direto na sua caixa de entrada.",
    placeholder: "voce@empresa.com",
    button: "Assinar grátis",
    noSpam: "Sem spam, cancele quando quiser.",
    thanks: "✅ Obrigado por se inscrever!",
    thanksSubtitle: "Enviaremos nossos melhores comparativos e ofertas.",
  },
  de: {
    title: "📬 Die besten SaaS-Angebote erhalten",
    subtitle: "Neue Vergleiche, exklusive Rabatte und Tool-Empfehlungen — direkt in Ihren Posteingang.",
    placeholder: "sie@firma.de",
    button: "Kostenlos abonnieren",
    noSpam: "Kein Spam, jederzeit abmelden.",
    thanks: "✅ Vielen Dank für Ihre Anmeldung!",
    thanksSubtitle: "Wir senden Ihnen unsere besten Vergleiche und Angebote.",
  },
};

export default function NewsletterSignup({ locale = "en" }: { locale?: string }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const t = labels[locale as keyof typeof labels] || labels.en;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 sm:p-8 text-center">
        <p className="text-green-800 font-semibold">{t.thanks}</p>
        <p className="text-green-600 text-sm mt-1">{t.thanksSubtitle}</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 sm:p-8 text-white">
      <h3 className="text-lg font-bold mb-1">{t.title}</h3>
      <p className="text-blue-100 text-sm mb-4">{t.subtitle}</p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.placeholder} required className="flex-1 px-4 py-2.5 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50" />
        <button type="submit" className="px-6 py-2.5 bg-white text-blue-700 font-semibold text-sm rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap">{t.button}</button>
      </form>
      <p className="text-blue-200 text-xs mt-3">{t.noSpam}</p>
    </div>
  );
}
