"use client";

import { useState } from "react";

interface LeadCaptureTranslations {
  title: string;
  description: string;
  placeholder: string;
  buttonText: string;
  successText: string;
  downloadText: string;
  errorText: string;
  comingSoonText: string;
}

const defaultTranslations: Record<string, LeadCaptureTranslations> = {
  en: {
    title: "Free Guide",
    description: "Get our free guide delivered to your inbox.",
    placeholder: "Enter your email",
    buttonText: "Get Your Free Guide",
    successText: "Check your inbox!",
    downloadText: "Download Now",
    errorText: "Something went wrong. Please try again.",
    comingSoonText: "Guide coming soon! We will notify you when it is ready.",
  },
  fr: {
    title: "Guide Gratuit",
    description: "Recevez notre guide gratuit dans votre boite email.",
    placeholder: "Votre adresse email",
    buttonText: "Obtenir le guide gratuit",
    successText: "Verifiez votre boite de reception !",
    downloadText: "Telecharger maintenant",
    errorText: "Une erreur est survenue. Veuillez reessayer.",
    comingSoonText: "Guide bientot disponible ! Nous vous notifierons des qu'il sera pret.",
  },
  es: {
    title: "Guia Gratuita",
    description: "Recibe nuestra guia gratuita en tu correo electronico.",
    placeholder: "Tu correo electronico",
    buttonText: "Obtener la guia gratuita",
    successText: "Revisa tu bandeja de entrada!",
    downloadText: "Descargar ahora",
    errorText: "Algo salio mal. Intentalo de nuevo.",
    comingSoonText: "Guia disponible pronto! Te notificaremos cuando este lista.",
  },
  pt: {
    title: "Guia Gratuito",
    description: "Receba nosso guia gratuito no seu email.",
    placeholder: "Seu endereco de email",
    buttonText: "Obter o guia gratuito",
    successText: "Verifique sua caixa de entrada!",
    downloadText: "Baixar agora",
    errorText: "Algo deu errado. Tente novamente.",
    comingSoonText: "Guia em breve! Notificaremos voce quando estiver pronto.",
  },
  de: {
    title: "Kostenloser Leitfaden",
    description: "Erhalten Sie unseren kostenlosen Leitfaden per E-Mail.",
    placeholder: "Ihre E-Mail-Adresse",
    buttonText: "Kostenlosen Leitfaden erhalten",
    successText: "Pruefen Sie Ihren Posteingang!",
    downloadText: "Jetzt herunterladen",
    errorText: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.",
    comingSoonText: "Leitfaden kommt bald! Wir benachrichtigen Sie, wenn er fertig ist.",
  },
};

interface LeadCaptureFormProps {
  sector: string;
  source: string;
  downloadUrl?: string;
  locale?: string;
  guideName?: string;
}

export default function LeadCaptureForm({
  sector,
  source,
  downloadUrl,
  locale = "en",
  guideName,
}: LeadCaptureFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const t = defaultTranslations[locale] || defaultTranslations.en;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, sector, source }),
      });

      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6 sm:p-8">
      <div className="flex items-start gap-3 mb-4">
        <span className="text-3xl">📥</span>
        <div>
          <h3 className="text-lg font-bold text-gray-900">{t.title}</h3>
          {guideName && (
            <p className="text-sm font-medium text-blue-700 mt-0.5">{guideName}</p>
          )}
          <p className="text-sm text-gray-600 mt-1">{t.description}</p>
        </div>
      </div>

      {status === "success" ? (
        <div className="text-center py-4">
          <span className="text-4xl mb-3 block">✅</span>
          <p className="text-green-700 font-semibold mb-3">{t.successText}</p>
          {downloadUrl ? (
            <a
              href={downloadUrl}
              download
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <span>⬇️</span>
              {t.downloadText}
            </a>
          ) : (
            <p className="text-sm text-gray-500 italic">{t.comingSoonText}</p>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.placeholder}
            required
            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors whitespace-nowrap"
          >
            {status === "loading" ? "..." : t.buttonText}
          </button>
        </form>
      )}

      {status === "error" && (
        <p className="text-red-600 text-sm mt-2">{t.errorText}</p>
      )}
    </div>
  );
}
