"use client"

import { useState, useMemo, useEffect, useRef, useCallback } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { QuoteCard } from "@/components/quote-card"
import { QuotesGridSkeleton } from "@/components/quote-skeleton"
import { Loader2 } from "lucide-react"

const allQuotes = [
  {
    id: 1,
    quote: "Here's looking at you, kid.",
    movie: "Casablanca",
    year: 1942,
    character: "Rick Blaine",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80"
  },
  {
    id: 2,
    quote: "May the Force be with you.",
    movie: "Star Wars",
    year: 1977,
    character: "Obi-Wan Kenobi",
    category: "Sci-Fi"
  },
  {
    id: 3,
    quote: "I'm gonna make him an offer he can't refuse.",
    movie: "The Godfather",
    year: 1972,
    character: "Don Vito Corleone",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80"
  },
  {
    id: 4,
    quote: "You talking to me?",
    movie: "Taxi Driver",
    year: 1976,
    character: "Travis Bickle",
    category: "Drama"
  },
  {
    id: 5,
    quote: "Frankly, my dear, I don't give a damn.",
    movie: "Gone with the Wind",
    year: 1939,
    character: "Rhett Butler",
    category: "Classic"
  },
  {
    id: 6,
    quote: "I'll be back.",
    movie: "The Terminator",
    year: 1984,
    character: "The Terminator",
    category: "Action",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80"
  },
  {
    id: 7,
    quote: "After all, tomorrow is another day!",
    movie: "Gone with the Wind",
    year: 1939,
    character: "Scarlett O'Hara",
    category: "Classic"
  },
  {
    id: 8,
    quote: "You can't handle the truth!",
    movie: "A Few Good Men",
    year: 1992,
    character: "Col. Nathan Jessup",
    category: "Drama"
  },
  {
    id: 9,
    quote: "To infinity and beyond!",
    movie: "Toy Story",
    year: 1995,
    character: "Buzz Lightyear",
    category: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&q=80"
  },
  {
    id: 10,
    quote: "Why so serious?",
    movie: "The Dark Knight",
    year: 2008,
    character: "The Joker",
    category: "Action"
  },
  {
    id: 11,
    quote: "You had me at hello.",
    movie: "Jerry Maguire",
    year: 1996,
    character: "Dorothy Boyd",
    category: "Romance"
  },
  {
    id: 12,
    quote: "Life is like a box of chocolates. You never know what you're gonna get.",
    movie: "Forrest Gump",
    year: 1994,
    character: "Forrest Gump",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800&q=80"
  },
  {
    id: 13,
    quote: "I see dead people.",
    movie: "The Sixth Sense",
    year: 1999,
    character: "Cole Sear",
    category: "Drama"
  },
  {
    id: 14,
    quote: "E.T. phone home.",
    movie: "E.T. the Extra-Terrestrial",
    year: 1982,
    character: "E.T.",
    category: "Sci-Fi"
  },
  {
    id: 15,
    quote: "As you wish.",
    movie: "The Princess Bride",
    year: 1987,
    character: "Westley",
    category: "Romance",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80"
  },
  {
    id: 16,
    quote: "Here's Johnny!",
    movie: "The Shining",
    year: 1980,
    character: "Jack Torrance",
    category: "Drama"
  },
  {
    id: 17,
    quote: "Hasta la vista, baby.",
    movie: "Terminator 2: Judgment Day",
    year: 1991,
    character: "The Terminator",
    category: "Action"
  },
  {
    id: 18,
    quote: "My mama always said life was like a box of chocolates.",
    movie: "Forrest Gump",
    year: 1994,
    character: "Forrest Gump",
    category: "Drama"
  },
  {
    id: 19,
    quote: "I'm the king of the world!",
    movie: "Titanic",
    year: 1997,
    character: "Jack Dawson",
    category: "Romance",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&q=80"
  },
  {
    id: 20,
    quote: "Nobody puts Baby in a corner.",
    movie: "Dirty Dancing",
    year: 1987,
    character: "Johnny Castle",
    category: "Romance"
  },
  {
    id: 21,
    quote: "Elementary, my dear Watson.",
    movie: "The Adventures of Sherlock Holmes",
    year: 1939,
    character: "Sherlock Holmes",
    category: "Classic"
  },
  {
    id: 22,
    quote: "I am your father.",
    movie: "Star Wars: The Empire Strikes Back",
    year: 1980,
    character: "Darth Vader",
    category: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1472457897821-70d3819a0e24?w=800&q=80"
  },
  {
    id: 23,
    quote: "Roads? Where we're going we don't need roads.",
    movie: "Back to the Future",
    year: 1985,
    character: "Doc Brown",
    category: "Sci-Fi"
  },
  {
    id: 24,
    quote: "Just keep swimming.",
    movie: "Finding Nemo",
    year: 2003,
    character: "Dory",
    category: "Drama"
  },
  {
    id: 25,
    quote: "There's no place like home.",
    movie: "The Wizard of Oz",
    year: 1939,
    character: "Dorothy",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80"
  },
  {
    id: 26,
    quote: "I feel the need... the need for speed.",
    movie: "Top Gun",
    year: 1986,
    character: "Maverick",
    category: "Action"
  },
  {
    id: 27,
    quote: "Show me the money!",
    movie: "Jerry Maguire",
    year: 1996,
    character: "Rod Tidwell",
    category: "Drama"
  },
  {
    id: 28,
    quote: "Go ahead, make my day.",
    movie: "Sudden Impact",
    year: 1983,
    character: "Harry Callahan",
    category: "Action",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80"
  },
  {
    id: 29,
    quote: "Houston, we have a problem.",
    movie: "Apollo 13",
    year: 1995,
    character: "Jim Lovell",
    category: "Drama"
  },
  {
    id: 30,
    quote: "They may take our lives, but they'll never take our freedom!",
    movie: "Braveheart",
    year: 1995,
    character: "William Wallace",
    category: "Action"
  },
  {
    id: 31,
    quote: "With great power comes great responsibility.",
    movie: "Spider-Man",
    year: 2002,
    character: "Uncle Ben",
    category: "Action",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&q=80"
  },
  {
    id: 32,
    quote: "You're gonna need a bigger boat.",
    movie: "Jaws",
    year: 1975,
    character: "Martin Brody",
    category: "Action"
  },
  {
    id: 33,
    quote: "I drink your milkshake!",
    movie: "There Will Be Blood",
    year: 2007,
    character: "Daniel Plainview",
    category: "Drama"
  },
  {
    id: 34,
    quote: "Say hello to my little friend!",
    movie: "Scarface",
    year: 1983,
    character: "Tony Montana",
    category: "Action",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80"
  },
  {
    id: 35,
    quote: "Carpe diem. Seize the day, boys.",
    movie: "Dead Poets Society",
    year: 1989,
    character: "John Keating",
    category: "Drama"
  },
  {
    id: 36,
    quote: "I wish I knew how to quit you.",
    movie: "Brokeback Mountain",
    year: 2005,
    character: "Jack Twist",
    category: "Romance"
  },
  {
    id: 37,
    quote: "Wax on, wax off.",
    movie: "The Karate Kid",
    year: 1984,
    character: "Mr. Miyagi",
    category: "Action",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80"
  },
  {
    id: 38,
    quote: "Keep your friends close, but your enemies closer.",
    movie: "The Godfather Part II",
    year: 1974,
    character: "Michael Corleone",
    category: "Drama"
  },
  {
    id: 39,
    quote: "Yo, Adrian!",
    movie: "Rocky",
    year: 1976,
    character: "Rocky Balboa",
    category: "Action"
  },
  {
    id: 40,
    quote: "I am Groot.",
    movie: "Guardians of the Galaxy",
    year: 2014,
    character: "Groot",
    category: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80"
  },
  {
    id: 41,
    quote: "We're not in Kansas anymore.",
    movie: "The Wizard of Oz",
    year: 1939,
    character: "Dorothy",
    category: "Classic"
  },
  {
    id: 42,
    quote: "A martini. Shaken, not stirred.",
    movie: "Goldfinger",
    year: 1964,
    character: "James Bond",
    category: "Action"
  },
  {
    id: 43,
    quote: "I could've been a contender.",
    movie: "On the Waterfront",
    year: 1954,
    character: "Terry Malloy",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80"
  },
  {
    id: 44,
    quote: "What we've got here is failure to communicate.",
    movie: "Cool Hand Luke",
    year: 1967,
    character: "Captain",
    category: "Classic"
  },
  {
    id: 45,
    quote: "The truth? You can't handle the truth!",
    movie: "A Few Good Men",
    year: 1992,
    character: "Col. Nathan Jessup",
    category: "Drama"
  },
  {
    id: 46,
    quote: "I have always depended on the kindness of strangers.",
    movie: "A Streetcar Named Desire",
    year: 1951,
    character: "Blanche DuBois",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80"
  },
  {
    id: 47,
    quote: "I'll have what she's having.",
    movie: "When Harry Met Sally",
    year: 1989,
    character: "Customer",
    category: "Romance"
  },
  {
    id: 48,
    quote: "Love means never having to say you're sorry.",
    movie: "Love Story",
    year: 1970,
    character: "Jennifer Cavalleri",
    category: "Romance"
  },
  {
    id: 49,
    quote: "This is the beginning of a beautiful friendship.",
    movie: "Casablanca",
    year: 1942,
    character: "Rick Blaine",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&q=80"
  },
  {
    id: 50,
    quote: "Remember, with great power comes great responsibility.",
    movie: "Spider-Man",
    year: 2002,
    character: "Uncle Ben",
    category: "Action"
  },
  {
    id: 51,
    quote: "The first rule of Fight Club is: You do not talk about Fight Club.",
    movie: "Fight Club",
    year: 1999,
    character: "Tyler Durden",
    category: "Drama"
  },
  {
    id: 52,
    quote: "I'm walking here! I'm walking here!",
    movie: "Midnight Cowboy",
    year: 1969,
    character: "Ratso Rizzo",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&q=80"
  },
  {
    id: 53,
    quote: "There's no crying in baseball!",
    movie: "A League of Their Own",
    year: 1992,
    character: "Jimmy Dugan",
    category: "Drama"
  },
  {
    id: 54,
    quote: "Fasten your seatbelts. It's going to be a bumpy night.",
    movie: "All About Eve",
    year: 1950,
    character: "Margo Channing",
    category: "Classic"
  },
  {
    id: 55,
    quote: "I am Iron Man.",
    movie: "Iron Man",
    year: 2008,
    character: "Tony Stark",
    category: "Action",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80"
  },
  {
    id: 56,
    quote: "Bond. James Bond.",
    movie: "Dr. No",
    year: 1962,
    character: "James Bond",
    category: "Action"
  },
  {
    id: 57,
    quote: "I see now that the circumstances of one's birth are irrelevant; it is what you do with the gift of life that determines who you are.",
    movie: "Pokemon: The First Movie",
    year: 1998,
    character: "Mewtwo",
    category: "Sci-Fi"
  },
  {
    id: 58,
    quote: "Every time a bell rings, an angel gets his wings.",
    movie: "It's a Wonderful Life",
    year: 1946,
    character: "Zuzu Bailey",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80"
  },
  {
    id: 59,
    quote: "Get busy living, or get busy dying.",
    movie: "The Shawshank Redemption",
    year: 1994,
    character: "Andy Dufresne",
    category: "Drama"
  },
  {
    id: 60,
    quote: "You shall not pass!",
    movie: "The Lord of the Rings: The Fellowship of the Ring",
    year: 2001,
    character: "Gandalf",
    category: "Sci-Fi"
  }
]

const QUOTES_PER_PAGE = 9

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [displayedQuotes, setDisplayedQuotes] = useState<typeof allQuotes>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const loaderRef = useRef<HTMLDivElement>(null)

  const filteredQuotes = useMemo(() => {
    return allQuotes.filter((quote) => {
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
                  image={quote.image}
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
        </div>
      </footer>
    </main>
  )
}
