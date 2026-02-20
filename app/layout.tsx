import React from "react";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { WEB_SITE_DOMAIN, WEB_SITE_NAME } from "@/lib/utils";
import GoogleAnalytics from "./_components/GoogleAnalytics";
import GoogleTagManager from "./_components/GoogleTagManager";
import GTMNoScript from "./_components/GTMNoScript";

const _inter = Inter({ subsets: ["latin"] });
const _playfair = Playfair_Display({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(WEB_SITE_DOMAIN),

  title: {
    template: `%s | ${WEB_SITE_NAME}`,
    default: `${WEB_SITE_NAME} – Movie Quotes, Sound Clips & Iconic Film Lines`,
  },

  description:
    "Explore thousands of famous movie quotes, iconic film lines, and movie sound clips. Discover quotes with audio from classic films and modern blockbusters.",

  keywords: [
    // Core
    "movie quotes",
    "famous movie quotes",
    "iconic movie lines",
    "film quotes",
    "cinema quotes",

    // Audio SEO (🔥 important)
    "movie quotes audio",
    "movie sound clips",
    "film sound effects",
    "movie dialogues audio",
    "famous movie lines audio",

    // Long tail
    "best movie quotes of all time",
    "classic movie quotes",
    "romantic movie quotes",
    "inspirational movie quotes",
  ],

  authors: [{ name: `${WEB_SITE_NAME} Team` }],
  creator: WEB_SITE_NAME,
  publisher: WEB_SITE_NAME,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    url: WEB_SITE_DOMAIN,
    title: `${WEB_SITE_NAME} – Movie Quotes & Sound Clips`,
    description:
      "Browse famous movie quotes, iconic film lines, and listen to movie sound clips from your favorite films.",
    siteName: WEB_SITE_NAME,
    locale: "en_US",
    images: [
      {
        url: `${WEB_SITE_DOMAIN}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Movie Quotes Vibe",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${WEB_SITE_NAME} – Movie Quotes & Sound Clips`,
    description:
      "Discover iconic movie quotes and listen to famous movie lines with audio.",
    images: [`${WEB_SITE_DOMAIN}/og-image.jpg`],
  },

  alternates: {
    canonical: WEB_SITE_DOMAIN,
  },

  category: "entertainment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-Q8LG6FB020"
        ></script>
        <script>
          window.dataLayer = window.dataLayer || []; function gtag()
          {/* @ts-ignore */}
          {dataLayer?.push(arguments)}
          gtag('js', new Date()); gtag('config', 'G-Q8LG6FB020');
        </script>
        {/* <GoogleAnalytics /> */}
        <GoogleTagManager />
        <GTMNoScript />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: WEB_SITE_NAME,
              url: WEB_SITE_DOMAIN,
              potentialAction: {
                "@type": "SearchAction",
                target: `${WEB_SITE_DOMAIN}/search?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
