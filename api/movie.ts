import { DATA_QUOTES } from "@/database/quotes";

export const getQuotesByMovie = (movieId: number) =>{
    return DATA_QUOTES.filter((quote) => quote.movieId === movieId);
}

type FilterOptions<T> = {
    items: T[];
    searchQuery: string;
    activeCategory: string;
    searchFields: (keyof T)[];
    getCategories: (item: T) => string[]; // how to read categories
  };
  
  export function filterBySearchAndCategory<T>({
    items,
    searchQuery,
    activeCategory,
    searchFields,
    getCategories,
  }: FilterOptions<T>) {
    const q = searchQuery.toLowerCase().trim();
  
    return items.filter((item) => {
      // 🔎 SEARCH MATCH
      const matchesSearch =
        q === "" ||
        searchFields.some((field) => {
          const value = item[field];
          return (
            typeof value === "string" &&
            value.toLowerCase().includes(q)
          );
        });
  
      // 🏷 CATEGORY MATCH
      const categories = getCategories(item);
      const matchesCategory =
        activeCategory === "All" || categories.includes(activeCategory);
  
      return matchesSearch && matchesCategory;
    });
  }
  