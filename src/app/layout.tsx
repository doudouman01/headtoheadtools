import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.headtoheadtools.com"),
  title: {
    default: "HeadToHeadTools — Honest SaaS Comparisons for Every Industry",
    template: "%s | HeadToHeadTools",
  },
  description:
    "Side-by-side SaaS comparisons built for real professionals. Find the best tools for restaurants, salons, coaches, real estate and more.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.headtoheadtools.com",
    siteName: "HeadToHeadTools",
    title: "HeadToHeadTools — Honest SaaS Comparisons for Every Industry",
    description:
      "Side-by-side SaaS comparisons built for real professionals. Find the best tools for restaurants, salons, coaches, real estate and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HeadToHeadTools — Honest SaaS Comparisons",
    description:
      "Side-by-side SaaS comparisons built for real professionals.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.headtoheadtools.com" },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7225007611886114"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans transition-colors">
        <GoogleAnalytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
