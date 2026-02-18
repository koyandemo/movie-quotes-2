import { notFound } from "next/navigation";
import ReelsPageClient from "./client";
import { QUOTES } from "@/database/quotes";
import { WEB_SITE_DOMAIN, WEB_SITE_NAME } from "@/lib/utils";
import { getQuotesByMovie } from "@/api/movie";
import { QuoteT } from "@/types/quote.type";

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const idNum = Number(id);

  const quote = QUOTES.find(q => q.id === idNum);

  if (!quote) {
    return {
      title: `Movie Quote Not Found - ${WEB_SITE_NAME}`,
      description: "The requested movie quote could not be found.",
    };
  }

  return {
    title: `${quote.quote} - ${quote.movie} (${quote.year}) | ${WEB_SITE_NAME}`,
    description: `View this iconic quote from ${quote.movie} (${quote.year}): "${quote.quote}". Discover more memorable movie quotes at ${WEB_SITE_NAME}.`,
    openGraph: {
      title: `${quote.quote} - ${quote.movie} (${quote.year})`,
      description: `Iconic quote from ${quote.movie}: "${quote.quote}"`,
      type: "video.other",
      url: `${WEB_SITE_DOMAIN}/reels/${quote.id}`,
    },
    twitter: {
      card: "summary",
      title: `${quote.quote} - ${quote.movie} (${quote.year})`,
      description: `Iconic quote from ${quote.movie}: "${quote.quote}"`,
    },
  };
}

export default async function ReelsPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const idNum = Number(id);

  if (isNaN(idNum)) {
    notFound();
  }

  const quoteExists:QuoteT = QUOTES.find(q => q.id === idNum);
  

  if (!quoteExists) {
    notFound();
  }

  const filterQuotes = getQuotesByMovie(quoteExists.movieId as number)
  return <ReelsPageClient startId={idNum} quotes={filterQuotes} />;
}
