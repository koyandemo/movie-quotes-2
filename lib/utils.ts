import { QuoteT } from '@/types/quote.type';
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const WEB_SITE_NAME="Movie Quotes Vibe"
export const WEB_SITE_DOMAIN="https://www.moviequotesvibe.com"

export const CATEGORIES = ["All", "Classic", "Action", "Drama", "Sci-Fi", "Romance"] as const;

export function shuffleArray(array:QuoteT[]) {
  const newArray = [...array]; // don't mutate original

  for (let i = newArray.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    // swap
    [newArray[i], newArray[randomIndex]] = [newArray[randomIndex], newArray[i]];
  }

  return newArray;
}
