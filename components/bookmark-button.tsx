'use client';

import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useBookmarkStore } from '@/lib/bookmarkStore';
import { QuoteT } from '@/types/quote.type';

interface BookmarkButtonProps {
  quote: QuoteT;
  size?: 'sm' | 'md' | 'lg';
}

export function BookmarkButton({ quote, size = 'md' }: BookmarkButtonProps) {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarkStore();
  const bookmarked = isBookmarked(quote.id);

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(quote.id);
    } else {
      addBookmark(quote);
    }
  };

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-7 h-7',
  };

  return (
    <button
      onClick={(e) => {
        console.log("34")
        e.stopPropagation();
        handleBookmark();
      }}
      className="flex items-center cursor-pointer gap-1.5 z-[1000] text-muted-foreground hover:text-primary transition-colors"
    >
      <Heart
        className={cn(
          sizeClasses[size],
          'transition-all',
          bookmarked && 'fill-primary text-primary scale-110'
        )}
      />
    </button>
  );
}