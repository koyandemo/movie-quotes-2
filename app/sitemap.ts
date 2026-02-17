import { QUOTES } from "@/database/quotes";
import { WEB_SITE_DOMAIN } from "@/lib/utils";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  // Base URLs for static pages
  const staticPages = [
    {
      url: `${WEB_SITE_DOMAIN}/`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: `${WEB_SITE_DOMAIN}/bookmarks`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${WEB_SITE_DOMAIN}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    {
      url: `${WEB_SITE_DOMAIN}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
  ];

  // Dynamic reel pages for each quote
  const reelPages = QUOTES.map((quote) => ({
    url: `${WEB_SITE_DOMAIN}/reels/${quote.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...reelPages];
}
