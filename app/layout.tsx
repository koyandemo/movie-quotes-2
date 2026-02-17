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
  title: {
    template: `%s | ${WEB_SITE_NAME} - Iconic Movie Quotes`,
    default: `${WEB_SITE_NAME} - Iconic Movie Quotes | Cinema History Collection`,
  },
  description:
    "Discover and explore the most memorable quotes from cinema history. Browse thousands of iconic movie quotes from classic films to modern blockbusters.",
  keywords: [
    "movie quotes",
    "film quotes",
    "cinema quotes",
    "iconic quotes",
    "classic movies",
    "movie dialogues",
    "movie lines",
    "film history",
  ],
  authors: [{ name: `${WEB_SITE_NAME} Team` }],
  creator: `${WEB_SITE_NAME}`,
  publisher: `${WEB_SITE_NAME}`,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: `${WEB_SITE_NAME} - Iconic Movie Quotes`,
    description: `Discover and explore the most memorable quotes from cinema history`,
    url: `${WEB_SITE_DOMAIN}`,
    siteName: `${WEB_SITE_NAME}`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${WEB_SITE_NAME} - Iconic Movie Quotes`,
    description:
      "Discover and explore the most memorable quotes from cinema history",
  },
  metadataBase: new URL(`${WEB_SITE_DOMAIN}`),
  icons: {
    icon: [
      {
        url: "/logo_white.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/logo.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/logo.png",
  },
  alternates: {
    canonical: `${WEB_SITE_NAME}`,
  },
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
        <GoogleAnalytics />
        <GoogleTagManager />
        <GTMNoScript />
        <Analytics />
        {/* <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-Q8LG6FB020"
        ></script>
        <script>
          window.dataLayer = window.dataLayer || []; function gtag()
          {dataLayer?.push(arguments)}
          gtag('js', new Date()); gtag('config', 'G-Q8LG6FB020');
        </script> */}
      </body>
    </html>
  );
}
