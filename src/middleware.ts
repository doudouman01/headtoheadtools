import { NextRequest, NextResponse } from "next/server";

const LOCALES = ["en", "es", "fr", "pt", "de"];
const DEFAULT_LOCALE = "en";

function getPreferredLocale(request: NextRequest): string {
  // Check cookie first (user's previous choice)
  const cookieLocale = request.cookies.get("h2h-locale")?.value;
  if (cookieLocale && LOCALES.includes(cookieLocale)) return cookieLocale;

  // Check Accept-Language header
  const acceptLang = request.headers.get("accept-language") || "";
  const languages = acceptLang.split(",").map((lang) => {
    const [code, quality] = lang.trim().split(";q=");
    return { code: code.split("-")[0].toLowerCase(), quality: quality ? parseFloat(quality) : 1 };
  });
  languages.sort((a, b) => b.quality - a.quality);

  for (const lang of languages) {
    if (lang.code === "es") return "es";
    if (lang.code === "fr") return "fr";
    if (lang.code === "pt") return "pt";
    if (lang.code === "de") return "de";
  }

  return DEFAULT_LOCALE;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static files, API routes, and assets
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt"
  ) {
    return NextResponse.next();
  }

  // Check if pathname already has a locale prefix
  const pathLocale = pathname.startsWith("/es") ? "es" : pathname.startsWith("/fr") ? "fr" : pathname.startsWith("/pt") ? "pt" : pathname.startsWith("/de") ? "de" : null;

  if (pathLocale) {
    // Already on a localized path — set cookie and continue
    const response = NextResponse.next();
    response.cookies.set("h2h-locale", pathLocale, { maxAge: 60 * 60 * 24 * 365, path: "/" });
    // Inject visitor country from Vercel geo header
    const country = request.headers.get("x-vercel-ip-country") || "US";
    response.cookies.set("visitor-country", country, { httpOnly: false, sameSite: "lax", maxAge: 86400, path: "/" });
    return response;
  }

  // Root paths (EN or needs redirect)
  // Check if user has explicitly chosen EN (cookie set)
  const cookieLocale = request.cookies.get("h2h-locale")?.value;
  if (cookieLocale === "en") {
    const response = NextResponse.next();
    const country = request.headers.get("x-vercel-ip-country") || "US";
    response.cookies.set("visitor-country", country, { httpOnly: false, sameSite: "lax", maxAge: 86400, path: "/" });
    return response;
  }

  // Detect preferred locale
  const preferred = getPreferredLocale(request);

  if (preferred !== "en") {
    // Redirect to localized version
    const url = request.nextUrl.clone();
    url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
    const response = NextResponse.redirect(url);
    response.cookies.set("h2h-locale", preferred, { maxAge: 60 * 60 * 24 * 365, path: "/" });
    const countryR = request.headers.get("x-vercel-ip-country") || "US";
    response.cookies.set("visitor-country", countryR, { httpOnly: false, sameSite: "lax", maxAge: 86400, path: "/" });
    return response;
  }

  // EN — just set cookie and continue
  const response = NextResponse.next();
  response.cookies.set("h2h-locale", "en", { maxAge: 60 * 60 * 24 * 365, path: "/" });
  const country = request.headers.get("x-vercel-ip-country") || "US";
  response.cookies.set("visitor-country", country, { httpOnly: false, sameSite: "lax", maxAge: 86400, path: "/" });
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon|.*\\..*).*)"],
};
