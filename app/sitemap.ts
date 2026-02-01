import { MetadataRoute } from 'next';
import { QUOTES } from '@/database/dbQuotes';

export default function sitemap(): MetadataRoute.Sitemap {
  // Base URLs for static pages
  const staticPages = [
    {
      url: 'https://www.cinequotes.com/',
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: 'https://www.cinequotes.com/bookmarks',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: 'https://www.cinequotes.com/terms',
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    },
    {
      url: 'https://www.cinequotes.com/privacy',
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    },
  ];

  // Dynamic reel pages for each quote
  const reelPages = QUOTES.map(quote => ({
    url: `https://www.cinequotes.com/reels/${quote.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...reelPages
  ];
}