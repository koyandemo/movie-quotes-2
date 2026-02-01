import { notFound } from "next/navigation";
import { QUOTES } from "@/database/dbQuotes";
import ReelsPageClient from "./client";

export async function generateMetadata({ params }: { params: { id: string } }) {
  const id = parseInt(params.id);
  const quote = QUOTES.find(q => q.id === id);
  
  if (!quote) {
    return {
      title: 'Movie Quote Not Found - CineQuotes',
      description: 'The requested movie quote could not be found.',
    };
  }
  
  return {
    title: `${quote.quote} - ${quote.movie} (${quote.year}) | CineQuotes`,
    description: `View this iconic quote from ${quote.movie} (${quote.year}): "${quote.quote}". Discover more memorable movie quotes at CineQuotes.`,
    openGraph: {
      title: `${quote.quote} - ${quote.movie} (${quote.year})`,
      description: `Iconic quote from ${quote.movie}: "${quote.quote}"`,
      type: 'video.other', // Using video.other as it's a movie quote
      url: `https://www.cinequotes.com/reels/${quote.id}`,
    },
    twitter: {
      card: 'summary',
      title: `${quote.quote} - ${quote.movie} (${quote.year})`,
      description: `Iconic quote from ${quote.movie}: "${quote.quote}"`,
    },
  };
}

export default function ReelsPage({ params }: { params: { id: string } }) {
  const startId = Number(params.id) || 1;
 
  return <ReelsPageClient startId={startId} />
}