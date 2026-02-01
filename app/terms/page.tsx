import Link from "next/link";
import TermsClient from "./client";

export async function generateMetadata() {
  return {
    title: 'Terms of Use & Copyright Policy - CineQuotes',
    description: 'Read our terms of use and copyright policy for CineQuotes. Understand how we respect intellectual property rights and fair use of movie quotes.',
    openGraph: {
      title: 'Terms of Use & Copyright Policy - CineQuotes',
      description: 'Terms of use and copyright policy for CineQuotes',
      type: 'website',
      url: 'https://www.cinequotes.com/terms',
    },
    twitter: {
      card: 'summary',
      title: 'Terms of Use & Copyright Policy - CineQuotes',
      description: 'Terms of use and copyright policy for CineQuotes',
    },
  };
}

export default function TermsPage() {
  return <TermsClient />;
}