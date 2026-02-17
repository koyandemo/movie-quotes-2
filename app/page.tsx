import { WEB_SITE_DOMAIN, WEB_SITE_NAME } from "@/lib/utils";
import HomePageClient from "./_components/HomePageClient";

export async function generateMetadata() {
  return {
    title: `${WEB_SITE_NAME} - Iconic Movie Quotes | Cinema History Collection`,
    description:
      "Discover and explore the most memorable quotes from cinema history. Browse thousands of iconic movie quotes from classic films to modern blockbusters.",
    keywords: [
      "movie quotes",
      "film quotes",
      "cinema quotes",
      "iconic quotes",
      "classic movies",
      "movie dialogues",
    ],
    openGraph: {
      title: `${WEB_SITE_NAME} - Iconic Movie Quotes`,
      description:
        "Discover and explore the most memorable quotes from cinema history",
      type: "website",
      url: `${WEB_SITE_DOMAIN}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${WEB_SITE_NAME} - Iconic Movie Quotes`,
      description:
        "Discover and explore the most memorable quotes from cinema history",
    },
  };
}

export default function Home() {
  return <HomePageClient />;
}
