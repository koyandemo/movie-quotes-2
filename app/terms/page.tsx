import { WEB_SITE_DOMAIN, WEB_SITE_NAME } from "@/lib/utils";
import TermsClient from "./client";

export async function generateMetadata() {
  return {
    title: `Terms of Use & Copyright Policy - ${WEB_SITE_NAME}`,
    description: `Read our terms of use and copyright policy for ${WEB_SITE_NAME}. Understand how we respect intellectual property rights and fair use of movie quotes.`,
    openGraph: {
      title: `Terms of Use & Copyright Policy - ${WEB_SITE_NAME}`,
      description: `Terms of use and copyright policy for ${WEB_SITE_NAME}`,
      type: 'website',
      url: `${WEB_SITE_DOMAIN}/terms`,
    },
    twitter: {
      card: 'summary',
      title: `Terms of Use & Copyright Policy - ${WEB_SITE_NAME}`,
      description: `Terms of use and copyright policy for ${WEB_SITE_NAME}`,
    },
  };
}

export default function TermsPage() {
  return <TermsClient />;
}