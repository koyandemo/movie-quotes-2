import { notFound } from "next/navigation";
import { QUOTES } from "@/database/dbQuotes";
import ReelsPageClient from "./client";

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const idNum = Number(id);

  const quote = QUOTES.find(q => q.id === idNum);

  if (!quote) {
    return {
      title: "Movie Quote Not Found - CineQuotes",
      description: "The requested movie quote could not be found.",
    };
  }

  return {
    title: `${quote.quote} - ${quote.movie} (${quote.year}) | CineQuotes`,
    description: `View this iconic quote from ${quote.movie} (${quote.year}): "${quote.quote}". Discover more memorable movie quotes at CineQuotes.`,
    openGraph: {
      title: `${quote.quote} - ${quote.movie} (${quote.year})`,
      description: `Iconic quote from ${quote.movie}: "${quote.quote}"`,
      type: "video.other",
      url: `https://www.cinequotes.com/reels/${quote.id}`,
    },
    twitter: {
      card: "summary",
      title: `${quote.quote} - ${quote.movie} (${quote.year})`,
      description: `Iconic quote from ${quote.movie}: "${quote.quote}"`,
    },
  };
}

// ✅ FIX 2 — Page must be async too
export default async function ReelsPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const idNum = Number(id);

  if (isNaN(idNum)) {
    notFound();
  }

  const quoteExists = QUOTES.some(q => q.id === idNum);

  if (!quoteExists) {
    notFound();
  }

  return <ReelsPageClient startId={idNum} />;
}
