import Link from "next/link";
import PrivacyClient from "./client";

export async function generateMetadata() {
  return {
    title: 'Privacy Policy - CineQuotes',
    description: 'Read our privacy policy for CineQuotes. Learn how we handle your data and respect your privacy when browsing movie quotes.',
    openGraph: {
      title: 'Privacy Policy - CineQuotes',
      description: 'Privacy policy for CineQuotes',
      type: 'website',
      url: 'https://www.cinequotes.com/privacy',
    },
    twitter: {
      card: 'summary',
      title: 'Privacy Policy - CineQuotes',
      description: 'Privacy policy for CineQuotes',
    },
  };
}

export default function PrivacyPolicyPage() {
  return <PrivacyClient />;
}