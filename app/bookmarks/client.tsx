"use client";

import { QuoteCard } from "@/components/quote-card";
import { useBookmarkStore } from "@/lib/bookmarkStore";
import { Heart, RotateCcw } from "lucide-react";

export default function BookmarksPageClient() {
  const { getBookmarks, removeBookmark } = useBookmarkStore();
  const bookmarks = getBookmarks();

  const handleRemoveBookmark = (id: number) => {
    removeBookmark(id);
  };

  return (
    <main className="container max-w-7xl mx-auto px-4 py-8">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-2">
          <Heart className="w-8 h-8 text-primary" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Your Bookmarks
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">
          {bookmarks.length} saved quote{bookmarks.length !== 1 ? 's' : ''}
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="text-center py-16">
          <div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
            <Heart className="w-12 h-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">No bookmarks yet</h2>
          <p className="text-muted-foreground mb-6">
            Save your favorite movie quotes by clicking the heart icon
          </p>
          <button 
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Back to quotes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarks.map((quote) => (
            <div key={quote.id} className="relative group">
              <QuoteCard
                id={quote.id}
                quote={quote.quote}
                movie={quote.movie}
                year={quote.year}
                character={quote.character}
                image={""}
              />
              <button
                onClick={() => handleRemoveBookmark(quote.id)}
                className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-destructive/90"
                aria-label="Remove bookmark"
              >
                <Heart className="w-4 h-4 fill-current" />
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}