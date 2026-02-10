import HomePageClient from "./_components/HomePageClient";

export async function generateMetadata() {
  return {
    title: 'CineQuotes - Iconic Movie Quotes | Cinema History Collection',
    description: 'Discover and explore the most memorable quotes from cinema history. Browse thousands of iconic movie quotes from classic films to modern blockbusters.',
    keywords: ['movie quotes', 'film quotes', 'cinema quotes', 'iconic quotes', 'classic movies', 'movie dialogues'],
    openGraph: {
      title: 'CineQuotes - Iconic Movie Quotes',
      description: 'Discover and explore the most memorable quotes from cinema history',
      type: 'website',
      url: 'https://www.cinequotes.com',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'CineQuotes - Iconic Movie Quotes',
      description: 'Discover and explore the most memorable quotes from cinema history',
    },
  };
}

export default function Home() {
  return <HomePageClient />;
}