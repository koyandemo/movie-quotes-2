import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { QuoteT } from '@/types/quote.type';

interface BookmarkState {
  bookmarks: QuoteT[];
  addBookmark: (quote: QuoteT) => void;
  removeBookmark: (id: number) => void;
  isBookmarked: (id: number) => boolean;
  getBookmarks: () => QuoteT[];
}

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      
      addBookmark: (quote: QuoteT) => 
        set((state) => ({
          bookmarks: [...state.bookmarks, quote]
        })),
      
      removeBookmark: (id: number) =>
        set((state) => ({
          bookmarks: state.bookmarks.filter(bookmark => bookmark.id !== id)
        })),
      
      isBookmarked: (id: number) => {
        return get().bookmarks.some(bookmark => bookmark.id === id);
      },
      
      getBookmarks: () => {
        return get().bookmarks;
      }
    }),
    {
      name: 'bookmarks-storage', // name of the item in the storage (must be unique)
    }
  )
);