import { DATA_QUOTES } from "@/database/quotes";
import { MOVIES } from "@/database/movies";
import { notFound } from "next/navigation";
import ReelsPageClient from "./client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;
  const idNum = Number(id);

  const movie = MOVIES.find((m) => m.slug.toLowerCase() === slug.toLowerCase());

  const quote =
    movie && DATA_QUOTES.find((q) => q.id === idNum && q.movieId === movie.id);

  if (!quote) {
    return {
      title: "Movie Quote Not Found - CineQuotes",
      description: "The requested movie quote could not be found.",
    };
  }

  return {
    title: `${quote.quote} - ${quote.movie} (${quote.year}) | CineQuotes`,
    description: `Iconic quote from ${quote.movie}: "${quote.quote}"`,
  };
}

export default async function ReelsPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;
  const idNum = Number(id);
  const slugNum = Number(slug);

  const movieExists = MOVIES.find((m) => m.id === slugNum);
  if (!movieExists || isNaN(idNum)) notFound();

  const quotes = DATA_QUOTES.filter((q) => q.movieId === movieExists.id);
  const quoteExists = quotes.some((q) => q.id === idNum);
  if (!quoteExists) notFound();

  return <ReelsPageClient startId={idNum} quotes={quotes} />;
}
