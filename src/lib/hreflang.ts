const BASE = "https://www.headtoheadtools.com";

export function getAlternates(path: string) {
  const cleanPath = path === "/" ? "" : path;
  return {
    canonical: `${BASE}${cleanPath}`,
    languages: {
      en: `${BASE}${cleanPath}`,
      es: `${BASE}/es${cleanPath}`,
      fr: `${BASE}/fr${cleanPath}`,
      pt: `${BASE}/pt${cleanPath}`,
      de: `${BASE}/de${cleanPath}`,
      "x-default": `${BASE}${cleanPath}`,
    },
  };
}

// For localized pages (FR/ES/PT/DE), the canonical should be the localized URL
export function getLocalizedAlternates(path: string, locale: string) {
  const cleanPath = path === "/" ? "" : path;
  const localizedPath =
    locale === "en" ? cleanPath : `/${locale}${cleanPath}`;
  return {
    canonical: `${BASE}${localizedPath}`,
    languages: {
      en: `${BASE}${cleanPath}`,
      es: `${BASE}/es${cleanPath}`,
      fr: `${BASE}/fr${cleanPath}`,
      pt: `${BASE}/pt${cleanPath}`,
      de: `${BASE}/de${cleanPath}`,
      "x-default": `${BASE}${cleanPath}`,
    },
  };
}
