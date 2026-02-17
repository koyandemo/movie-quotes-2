import { WEB_SITE_DOMAIN, WEB_SITE_NAME } from "@/lib/utils";
import PrivacyClient from "./client";


export async function generateMetadata() {
  return {
    title: `Privacy Policy - ${WEB_SITE_NAME}`,
    description: `Read our privacy policy for ${WEB_SITE_NAME}. Learn how we handle your data and respect your privacy when browsing movie quotes.`,
    openGraph: {
      title: `Privacy Policy - ${WEB_SITE_NAME}`,
      description: `Privacy policy for ${WEB_SITE_NAME}`,
      type: 'website',
      url: `${WEB_SITE_DOMAIN}/privacy`,
    },
    twitter: {
      card: 'summary',
      title: `Privacy Policy - ${WEB_SITE_NAME}`,
      description: `Privacy policy for ${WEB_SITE_NAME}`,
    },
  };
}

export default function PrivacyPolicyPage() {
  return <PrivacyClient />;
}