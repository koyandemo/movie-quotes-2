"use client";

import { useMemo, useState } from "react";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import Movies from "./Movies";
import Quotes from "./Quotes";
import { MOVIES } from "@/database/movies";
import { QUOTES } from "@/database/dbQuotes";
import { filterBySearchAndCategory } from "@/api/movie";
import Toolbar from "@/components/Toolbar";

type ViewType = "movies" | "quotes";

const HomePageClient = () => {
  const [activeView, setActiveView] = useState<ViewType>("movies");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const resetCategory = () => setActiveCategory("All");

  const filteredMovies = useMemo(
    () =>
      filterBySearchAndCategory({
        items: MOVIES,
        searchQuery,
        activeCategory,
        searchFields: ["name", "director", "description"],
        getCategories: (movie) => movie.categories,
      }),
    [searchQuery, activeCategory]
  );

  const filteredQuotes = useMemo(
    () =>
      filterBySearchAndCategory({
        items: QUOTES,
        searchQuery,
        activeCategory,
        searchFields: ["quote", "movie", "character"],
        getCategories: (quote) => [quote.category],
      }),
    [searchQuery, activeCategory]
  );

  return (
    <div>
      <Header />
      <Hero />

      <section className="max-w-7xl mx-auto pb-16">
        <Toolbar
          activeView={activeView}
          setActiveView={(view) => {
            setActiveView(view);
            resetCategory();
          }}
          searchOpen={searchOpen}
          setSearchOpen={setSearchOpen}
          onSearch={setSearchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {activeView === "movies" ? (
          <Movies filteredMovies={filteredMovies} />
        ) : (
          <Quotes movieSlug="" filteredQuotes={filteredQuotes} />
        )}
      </section>
    </div>
  );
};

export default HomePageClient;




// const filteredMovies = useMemo(() => {
//   return MOVIES.filter((movie) => {
//     const q = searchQuery.toLowerCase();

//     const matchesSearch =
//       movie.name.toLowerCase().includes(q) ||
//       movie.director.toLowerCase().includes(q) ||
//       movie.description.toLowerCase().includes(q);

//     const matchesCategory =
//       activeCategory === "All" ||
//       movie.categories.some((cat) => cat === activeCategory);

//     return matchesSearch && matchesCategory;
//   });
// }, [searchQuery, activeCategory]);

// const filteredQuotes = useMemo(() => {
//   return QUOTES.filter((quote) => {
//     const matchesSearch =
//       quote.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       quote.movie.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       (quote.character?.toLowerCase().includes(searchQuery.toLowerCase()) ??
//         false);

//     const matchesCategory =
//       activeCategory === "All" || quote.category === activeCategory;

//     return matchesSearch && matchesCategory;
//   });
// }, [searchQuery, activeCategory]);
