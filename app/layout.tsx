import React from "react"
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ["latin"] });
const _playfair = Playfair_Display({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: '%s | CineQuotes - Iconic Movie Quotes',
    default: 'CineQuotes - Iconic Movie Quotes | Cinema History Collection',
  },
  description: 'Discover and explore the most memorable quotes from cinema history. Browse thousands of iconic movie quotes from classic films to modern blockbusters.',
  keywords: ['movie quotes', 'film quotes', 'cinema quotes', 'iconic quotes', 'classic movies', 'movie dialogues', 'movie lines', 'film history'],
  authors: [{ name: 'CineQuotes Team' }],
  creator: 'CineQuotes',
  publisher: 'CineQuotes',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'CineQuotes - Iconic Movie Quotes',
    description: 'Discover and explore the most memorable quotes from cinema history',
    url: 'https://www.cinequotes.com',
    siteName: 'CineQuotes',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CineQuotes - Iconic Movie Quotes',
    description: 'Discover and explore the most memorable quotes from cinema history',
  },
  metadataBase: new URL('https://www.cinequotes.com'),
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  alternates: {
    canonical: 'https://www.cinequotes.com',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
