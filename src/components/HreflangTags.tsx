const BASE = "https://www.headtoheadtools.com";

interface HreflangTagsProps {
  path: string; // The path without locale prefix, e.g. "/email-marketing" or "/email-marketing/activecampaign-vs-mailchimp"
}

export default function HreflangTags({ path }: HreflangTagsProps) {
  const cleanPath = path === "/" ? "" : path;
  return (
    <>
      <link rel="alternate" hrefLang="en" href={`${BASE}${cleanPath}`} />
      <link rel="alternate" hrefLang="es" href={`${BASE}/es${cleanPath}`} />
      <link rel="alternate" hrefLang="fr" href={`${BASE}/fr${cleanPath}`} />
      <link rel="alternate" hrefLang="pt" href={`${BASE}/pt${cleanPath}`} />
      <link rel="alternate" hrefLang="x-default" href={`${BASE}${cleanPath}`} />
    </>
  );
}
