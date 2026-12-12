export const locales = ["en", "es", "fr", "pt", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function getLocaleFromPath(pathname: string): Locale {
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];
  if (first === "es" || first === "fr" || first === "pt" || first === "de") return first;
  return "en";
}

export function getLocalizedPath(path: string, locale: Locale): string {
  // Remove any existing locale prefix
  const clean = path.replace(/^\/(en|es|fr|pt|de)/, "") || "/";
  if (locale === "en") return clean;
  return `/${locale}${clean === "/" ? "" : clean}`;
}
