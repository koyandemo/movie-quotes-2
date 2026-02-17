"use client";

import { useRouter } from "next/navigation";
import { Quote, Share2, Play } from "lucide-react";
import { BookmarkButton } from "@/components/bookmark-button";
import { QuoteT } from "@/types/quote.type";

interface Props {
  id: number;
  quote: string;
  movie: string;
  year: number;
  movieId: string;
  character?: string;
  image?: string;
}

export function QuoteCard({
  id,
  quote,
  movie,
  year,
  movieId,
  character,
  image,
}: Props) {
  const router = useRouter();

  const fullQuote = {
    id,
    quote,
    movie,
    year,
    character: character || "",
    category: "General",
    image,
  } as QuoteT;

  const openReels = () => {
    if (movieId) {
      router.push(`/movies/${movieId}/reels/${id}`);
    } else {
      router.push(`/reels/${id}`);
    }
  };

  return (
    <div
      className="group relative aspect-[4/5] rounded-lg bg-card border border-border p-6 hover:border-primary/50 transition-all duration-300 cursor-pointer flex flex-col overflow-hidden"
      onClick={openReels}
    >
      {/* Play Button */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="p-2 rounded-full bg-primary/90">
          <Play className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
        </div>
      </div>

      {/* Quote Icon */}
      <Quote className="w-8 h-8 text-primary mb-4 opacity-60" />

      {/* Scrollable Quote */}
      <div className="relative flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto pr-2 scrollbar-hide">
          <p className="font-serif text-xl md:text-3xl text-foreground leading-relaxed text-balance">
            {'"'}
            {quote}
            {'"'}
          </p>
        </div>

        {/* Fade effect at bottom */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-card to-transparent" />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4">
        <div>
          {character && (
            <p className="text-muted-foreground text-sm mb-1">
              — {character}
            </p>
          )}
          <p className="text-primary font-medium">
            {movie}{" "}
            <span className="text-muted-foreground">({year})</span>
          </p>
        </div>

        {/* <div
          className="flex items-center gap-3"
          onClick={(e) => e.stopPropagation()} 
        >
          <BookmarkButton quote={fullQuote} />
          <button className="text-muted-foreground hover:text-primary transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div> */}
      </div>
    </div>
  );
}
