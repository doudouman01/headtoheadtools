"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sectors } from "@/lib/sectors";

const footerLabels = {
  en: {
    tagline: "Honest, side-by-side SaaS comparisons for every industry.",
    quickLinks: "Quick Links",
    home: "Home",
    about: "About",
    disclosure: "Disclosure",
    legal: "Legal",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    affiliateDisclosure: "Affiliate Disclosure",
    allRightsReserved: "All rights reserved.",
    industries: "Industries",
    sectors: "Sectors",
    moreSectors: "More Sectors",
    company: "Company",
    aboutUs: "About Us",
    sitemap: "Sitemap",
  },
  fr: {
    tagline: "Comparatifs honnêtes de logiciels SaaS côte à côte pour chaque secteur.",
    quickLinks: "Liens Rapides",
    home: "Accueil",
    about: "À propos",
    disclosure: "Divulgation",
    legal: "Mentions Légales",
    privacyPolicy: "Politique de Confidentialité",
    termsOfService: "Conditions d'Utilisation",
    affiliateDisclosure: "Divulgation d'Affiliation",
    allRightsReserved: "Tous droits réservés.",
    industries: "Secteurs",
    sectors: "Secteurs",
    moreSectors: "Plus de Secteurs",
    company: "Entreprise",
    aboutUs: "À propos",
    sitemap: "Plan du site",
  },
  es: {
    tagline: "Comparativas honestas de software SaaS lado a lado para cada industria.",
    quickLinks: "Enlaces Rápidos",
    home: "Inicio",
    about: "Acerca de",
    disclosure: "Divulgación",
    legal: "Legal",
    privacyPolicy: "Política de Privacidad",
    termsOfService: "Términos de Servicio",
    affiliateDisclosure: "Divulgación de Afiliados",
    allRightsReserved: "Todos los derechos reservados.",
    industries: "Industrias",
    sectors: "Industrias",
    moreSectors: "Más Industrias",
    company: "Empresa",
    aboutUs: "Acerca de",
    sitemap: "Mapa del sitio",
  },
  pt: {
    tagline: "Comparativos honestos de software SaaS lado a lado para cada setor.",
    quickLinks: "Links Rápidos",
    home: "Início",
    about: "Sobre",
    disclosure: "Divulgação",
    legal: "Legal",
    privacyPolicy: "Política de Privacidade",
    termsOfService: "Termos de Uso",
    affiliateDisclosure: "Divulgação de Afiliados",
    allRightsReserved: "Todos os direitos reservados.",
    industries: "Setores",
    sectors: "Setores",
    moreSectors: "Mais Setores",
    company: "Empresa",
    aboutUs: "Sobre Nós",
    sitemap: "Mapa do site",
  },
  de: {
    tagline: "Ehrliche SaaS-Vergleiche Seite an Seite für jede Branche.",
    quickLinks: "Schnelllinks",
    home: "Startseite",
    about: "Über uns",
    disclosure: "Offenlegung",
    legal: "Rechtliches",
    privacyPolicy: "Datenschutzrichtlinie",
    termsOfService: "Nutzungsbedingungen",
    affiliateDisclosure: "Affiliate-Offenlegung",
    allRightsReserved: "Alle Rechte vorbehalten.",
    industries: "Branchen",
    sectors: "Branchen",
    moreSectors: "Weitere Branchen",
    company: "Unternehmen",
    aboutUs: "Über uns",
    sitemap: "Sitemap",
  },
} as const;

type Locale = keyof typeof footerLabels;

function getSectorName(sector: (typeof sectors)[number], locale: Locale): string {
  if (locale === "en") return sector.name;
  return sector.translations[locale]?.name ?? sector.name;
}

export default function Footer() {
  const pathname = usePathname();
  const locale: Locale = pathname.startsWith("/fr") ? "fr" : pathname.startsWith("/es") ? "es" : pathname.startsWith("/pt") ? "pt" : pathname.startsWith("/de") ? "de" : "en";
  const prefix = locale === "en" ? "" : `/${locale}`;
  const t = footerLabels[locale];

  return (
    <footer className="bg-gray-900 text-gray-400 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div className="col-span-2 sm:col-span-1">
            <Link href={`${prefix}/`} className="inline-flex items-center gap-2 mb-4">
              <span className="bg-blue-600 text-white text-xs font-black px-2 py-1 rounded-lg">H2H</span>
              <span className="text-white font-bold text-lg">HeadToHead</span>
            </Link>
            <p className="text-sm leading-relaxed">{t.tagline}</p>
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">{t.sectors}</h3>
            <ul className="space-y-2 text-sm">
              {sectors.slice(0, 5).map((s) => (
                <li key={s.slug}><Link href={`${prefix}/${s.slug}`} className="hover:text-white transition-colors">{getSectorName(s, locale)}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">{t.moreSectors}</h3>
            <ul className="space-y-2 text-sm">
              {sectors.slice(5).map((s) => (
                <li key={s.slug}><Link href={`${prefix}/${s.slug}`} className="hover:text-white transition-colors">{getSectorName(s, locale)}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">{t.company}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href={`${prefix}/about`} className="hover:text-white transition-colors">{t.aboutUs}</Link></li>
              <li><Link href={`${prefix}/disclosure`} className="hover:text-white transition-colors">{t.affiliateDisclosure}</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-white transition-colors">{t.sitemap}</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs">&copy; 2026 HeadToHeadTools.com. {t.allRightsReserved}</p>
          <p className="text-xs mt-1 text-gray-500">As an Amazon Associate, we earn from qualifying purchases.</p>
          <div className="flex gap-6">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Twitter">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
