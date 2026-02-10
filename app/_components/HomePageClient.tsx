"use client";

import { Header } from "@/components/header";
import Movies from "./Movies";
import Quotes from "./Quotes";
import { useMemo, useState } from "react";
import { MOVIES } from "@/database/movies";
import { QUOTES } from "@/database/dbQuotes";
import { Hero } from "@/components/hero";

const HomePageClient = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  
  // New state to track which tab is active
  const [activeView, setActiveView] = useState<"movies" | "quotes">("movies");

  const filteredMovies = useMemo(() => {
    return MOVIES.filter((movie) => {
      const q = searchQuery.toLowerCase();

      const matchesSearch =
        movie.name.toLowerCase().includes(q) ||
        movie.director.toLowerCase().includes(q) ||
        movie.description.toLowerCase().includes(q);

      const matchesCategory =
        activeCategory === "All" ||
        movie.categories.some((cat) => cat === activeCategory);

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const filteredQuotes = useMemo(() => {
    return QUOTES.filter((quote) => {
      const matchesSearch =
        quote.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
        quote.movie.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (quote.character?.toLowerCase().includes(searchQuery.toLowerCase()) ??
          false);

      const matchesCategory =
        activeCategory === "All" || quote.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div>
      <Header
        allowSearch={true}
        onSearch={setSearchQuery}
        onCategoryChange={setActiveCategory}
        activeCategory={activeCategory}
      />

      <Hero />
      
      {/* NEW: Toggle Button UI */}
      <div className="flex justify-center my-20">
        <div className="bg-gray-200 p-1 rounded-lg inline-flex">
          <button
            onClick={() => {
              setActiveView("movies");
              setActiveCategory("All"); // Reset category when switching views
            }}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
              activeView === "movies"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Movies
          </button>
          <button
            onClick={() => {
              setActiveView("quotes");
              setActiveCategory("All"); // Reset category when switching views
            }}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
              activeView === "quotes"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Quotes
          </button>
        </div>
      </div>

      {/* Conditional Rendering based on Toggle */}
      {activeView === "movies" ? (
        <Movies filteredMovies={filteredMovies} />
      ) : (
        <Quotes filteredQuotes={filteredQuotes} />
      )}
    </div>
  );
};

export default HomePageClient;