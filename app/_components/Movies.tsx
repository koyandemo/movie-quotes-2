"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { MovieCard } from "@/components/movie-card";
import { Loader2 } from "lucide-react";
import { MovieT } from "@/types/movie.type";
import { QuotesGridSkeleton } from "@/components/quote-skeleton";

const MOVIES_PER_PAGE = 9;

export default function Movies({
  filteredMovies,
}: {
  filteredMovies: MovieT[];
}) {
  const [displayedMovies, setDisplayedMovies] = useState<MovieT[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);

  // 🔎 Filter movies

  // 🚀 Initial load
  useEffect(() => {
    setIsLoading(true);
    setPage(1);
    setDisplayedMovies([]);

    const timer = setTimeout(() => {
      const initial = filteredMovies.slice(0, MOVIES_PER_PAGE);
      setDisplayedMovies(initial);
      setHasMore(filteredMovies.length > MOVIES_PER_PAGE);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [filteredMovies]);

  // ⬇️ Load more
  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) return;

    setIsLoadingMore(true);
    const nextPage = page + 1;
    const start = page * MOVIES_PER_PAGE;
    const end = start + MOVIES_PER_PAGE;

    setTimeout(() => {
      const newMovies = filteredMovies.slice(start, end);
      if (newMovies.length > 0) {
        setDisplayedMovies((prev) => [...prev, ...newMovies]);
        setPage(nextPage);
        setHasMore(end < filteredMovies.length);
      } else {
        setHasMore(false);
      }
      setIsLoadingMore(false);
    }, 600);
  }, [filteredMovies, hasMore, isLoadingMore, page]);

  // 👀 Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore();
        }
      },
      { threshold: 0.1, rootMargin: "100px" }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [hasMore, isLoading, loadMore]);

  return (
    <main className="min-h-screen bg-background">
      <section className="max-w-7xl mx-auto pb-16">
        {/* <div className="flex items-center justify-between mb-8">
          <h3 className="font-serif text-2xl text-foreground">
            {activeCategory === "All" ? "All Movies" : activeCategory}
          </h3>
          <p className="text-muted-foreground text-sm">
            {filteredMovies.length} movies
          </p>
        </div> */}

        {isLoading ? (
          <QuotesGridSkeleton count={MOVIES_PER_PAGE} />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  id={movie.id}
                  name={movie.name}
                  year={movie.year}
                  director={movie.director}
                  poster={movie.poster}
                  banner={movie.banner}
                  production={movie.production}
                  slug={movie.slug}
                  description={movie.description}
                  categories={movie.categories}
                />
              ))}
            </div>

            <div ref={loaderRef} className="flex justify-center py-12">
              {isLoadingMore && (
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Loading more movies...</span>
                </div>
              )}

              {!hasMore && displayedMovies.length > 0 && (
                <p className="text-muted-foreground text-sm">
                  You've seen all {filteredMovies.length} movies
                </p>
              )}
            </div>
          </>
        )}

        {!isLoading && displayedMovies.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No movies found. Try a different search or category.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
