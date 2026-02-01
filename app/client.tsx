"use client"

import { useState, useMemo, useEffect, useRef, useCallback } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { QuoteCard } from "@/components/quote-card"
import { QuotesGridSkeleton } from "@/components/quote-skeleton"
import { Loader2 } from "lucide-react"
import { QUOTES } from "@/database/dbQuotes"
import { QuoteT } from "@/types/quote.type"

const QUOTES_PER_PAGE = 9

export default function HomePageClient() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [displayedQuotes, setDisplayedQuotes] = useState<QuoteT[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const loaderRef = useRef<HTMLDivElement>(null)

  const filteredQuotes = useMemo(() => {
    return QUOTES.filter((quote) => {
      const matchesSearch =
        quote.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
        quote.movie.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (quote.character?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)

      const matchesCategory =
        activeCategory === "All" || quote.category === activeCategory

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, activeCategory])

  // Initial load with skeleton
  useEffect(() => {
    setIsLoading(true)
    setPage(1)
    setDisplayedQuotes([])
    
    const timer = setTimeout(() => {
      const initialQuotes = filteredQuotes.slice(0, QUOTES_PER_PAGE)
      setDisplayedQuotes(initialQuotes)
      setHasMore(filteredQuotes.length > QUOTES_PER_PAGE)
      setIsLoading(false)
    }, 800)

    return () => clearTimeout(timer)
  }, [filteredQuotes])

  // Load more quotes
  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) return

    setIsLoadingMore(true)
    const nextPage = page + 1
    const start = page * QUOTES_PER_PAGE
    const end = start + QUOTES_PER_PAGE

    setTimeout(() => {
      const newQuotes = filteredQuotes.slice(start, end)
      if (newQuotes.length > 0) {
        setDisplayedQuotes(prev => [...prev, ...newQuotes])
        setPage(nextPage)
        setHasMore(end < filteredQuotes.length)
      } else {
        setHasMore(false)
      }
      setIsLoadingMore(false)
    }, 600)
  }, [filteredQuotes, hasMore, isLoadingMore, page])

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore()
        }
      },
      { threshold: 0.1, rootMargin: "100px" }
    )

    if (loaderRef.current) {
      observer.observe(loaderRef.current)
    }

    return () => observer.disconnect()
  }, [hasMore, isLoading, loadMore])

  return (
    <main className="min-h-screen bg-background">
      <Header
        onSearch={setSearchQuery}
        onCategoryChange={setActiveCategory}
        activeCategory={activeCategory}
      />
      <Hero />
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-serif text-2xl text-foreground">
            {activeCategory === "All" ? "All Quotes" : activeCategory}
          </h3>
          <p className="text-muted-foreground text-sm">
            {filteredQuotes.length} quotes
          </p>
        </div>
        
        {isLoading ? (
          <QuotesGridSkeleton count={QUOTES_PER_PAGE} />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedQuotes.map((quote) => (
                <QuoteCard
                  key={quote.id}
                  id={quote.id}
                  quote={quote.quote}
                  movie={quote.movie}
                  year={quote.year}
                  character={quote.character}
                  // image={quote.image}
                  image={""}
                />
              ))}
            </div>

            {/* Infinite scroll loader */}
            <div ref={loaderRef} className="flex justify-center py-12">
              {isLoadingMore && (
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Loading more quotes...</span>
                </div>
              )}
              {!hasMore && displayedQuotes.length > 0 && (
                <p className="text-muted-foreground text-sm">
                  You've seen all {filteredQuotes.length} quotes
                </p>
              )}
            </div>
          </>
        )}

        {!isLoading && displayedQuotes.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No quotes found. Try a different search or category.
            </p>
          </div>
        )}
      </section>
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            CineQuotes — Celebrating the art of cinema through words
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <a href="/terms" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Terms of Use
            </a>
            <a href="/privacy" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}