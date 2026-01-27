"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { useParams, useRouter } from "next/navigation"
import { Quote, Heart, Share2, X, ChevronUp, ChevronDown, Volume2, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils"

const allQuotes = [
  {
    id: 1,
    quote: "Here's looking at you, kid.",
    movie: "Casablanca",
    year: 1942,
    character: "Rick Blaine",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80"
  },
  {
    id: 2,
    quote: "May the Force be with you.",
    movie: "Star Wars",
    year: 1977,
    character: "Obi-Wan Kenobi",
    category: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1472457897821-70d3819a0e24?w=1200&q=80"
  },
  {
    id: 3,
    quote: "I'm gonna make him an offer he can't refuse.",
    movie: "The Godfather",
    year: 1972,
    character: "Don Vito Corleone",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80"
  },
  {
    id: 4,
    quote: "You talking to me?",
    movie: "Taxi Driver",
    year: 1976,
    character: "Travis Bickle",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&q=80"
  },
  {
    id: 5,
    quote: "Frankly, my dear, I don't give a damn.",
    movie: "Gone with the Wind",
    year: 1939,
    character: "Rhett Butler",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&q=80"
  },
  {
    id: 6,
    quote: "I'll be back.",
    movie: "The Terminator",
    year: 1984,
    character: "The Terminator",
    category: "Action",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&q=80"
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
    category: "Drama",
    image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1200&q=80"
  },
  {
    id: 9,
    quote: "To infinity and beyond!",
    movie: "Toy Story",
    year: 1995,
    character: "Buzz Lightyear",
    category: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&q=80"
  },
  {
    id: 10,
    quote: "Why so serious?",
    movie: "The Dark Knight",
    year: 2008,
    character: "The Joker",
    category: "Action",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80"
  },
  {
    id: 11,
    quote: "You had me at hello.",
    movie: "Jerry Maguire",
    year: 1996,
    character: "Dorothy Boyd",
    category: "Romance",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&q=80"
  },
  {
    id: 12,
    quote: "Life is like a box of chocolates. You never know what you're gonna get.",
    movie: "Forrest Gump",
    year: 1994,
    character: "Forrest Gump",
    category: "Drama"
  },
  {
    id: 13,
    quote: "I see dead people.",
    movie: "The Sixth Sense",
    year: 1999,
    character: "Cole Sear",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80"
  },
  {
    id: 14,
    quote: "E.T. phone home.",
    movie: "E.T. the Extra-Terrestrial",
    year: 1982,
    character: "E.T.",
    category: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1472457897821-70d3819a0e24?w=1200&q=80"
  },
  {
    id: 15,
    quote: "As you wish.",
    movie: "The Princess Bride",
    year: 1987,
    character: "Westley",
    category: "Romance",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&q=80"
  },
  {
    id: 16,
    quote: "Here's Johnny!",
    movie: "The Shining",
    year: 1980,
    character: "Jack Torrance",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&q=80"
  },
  {
    id: 17,
    quote: "Hasta la vista, baby.",
    movie: "Terminator 2: Judgment Day",
    year: 1991,
    character: "The Terminator",
    category: "Action",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&q=80"
  },
  {
    id: 18,
    quote: "My mama always said life was like a box of chocolates.",
    movie: "Forrest Gump",
    year: 1994,
    character: "Forrest Gump",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&q=80"
  },
  {
    id: 19,
    quote: "I'm the king of the world!",
    movie: "Titanic",
    year: 1997,
    character: "Jack Dawson",
    category: "Romance",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&q=80"
  },
  {
    id: 20,
    quote: "Nobody puts Baby in a corner.",
    movie: "Dirty Dancing",
    year: 1987,
    character: "Johnny Castle",
    category: "Romance",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&q=80"
  },
  {
    id: 21,
    quote: "Elementary, my dear Watson.",
    movie: "The Adventures of Sherlock Holmes",
    year: 1939,
    character: "Sherlock Holmes",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80"
  },
  {
    id: 22,
    quote: "I am your father.",
    movie: "Star Wars: The Empire Strikes Back",
    year: 1980,
    character: "Darth Vader",
    category: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1472457897821-70d3819a0e24?w=1200&q=80"
  },
  {
    id: 23,
    quote: "Roads? Where we're going we don't need roads.",
    movie: "Back to the Future",
    year: 1985,
    character: "Doc Brown",
    category: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80"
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
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&q=80"
  },
  {
    id: 26,
    quote: "I feel the need... the need for speed.",
    movie: "Top Gun",
    year: 1986,
    character: "Maverick",
    category: "Action",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&q=80"
  },
  {
    id: 27,
    quote: "Show me the money!",
    movie: "Jerry Maguire",
    year: 1996,
    character: "Rod Tidwell",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1200&q=80"
  },
  {
    id: 28,
    quote: "Go ahead, make my day.",
    movie: "Sudden Impact",
    year: 1983,
    character: "Harry Callahan",
    category: "Action",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&q=80"
  },
  {
    id: 29,
    quote: "Houston, we have a problem.",
    movie: "Apollo 13",
    year: 1995,
    character: "Jim Lovell",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1472457897821-70d3819a0e24?w=1200&q=80"
  },
  {
    id: 30,
    quote: "They may take our lives, but they'll never take our freedom!",
    movie: "Braveheart",
    year: 1995,
    character: "William Wallace",
    category: "Action",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80"
  },
  {
    id: 31,
    quote: "With great power comes great responsibility.",
    movie: "Spider-Man",
    year: 2002,
    character: "Uncle Ben",
    category: "Action",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&q=80"
  },
  {
    id: 32,
    quote: "You're gonna need a bigger boat.",
    movie: "Jaws",
    year: 1975,
    character: "Martin Brody",
    category: "Action",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80"
  },
  {
    id: 33,
    quote: "I drink your milkshake!",
    movie: "There Will Be Blood",
    year: 2007,
    character: "Daniel Plainview",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&q=80"
  },
  {
    id: 34,
    quote: "Say hello to my little friend!",
    movie: "Scarface",
    year: 1983,
    character: "Tony Montana",
    category: "Action",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80"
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
    category: "Romance",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&q=80"
  },
  {
    id: 37,
    quote: "Wax on, wax off.",
    movie: "The Karate Kid",
    year: 1984,
    character: "Mr. Miyagi",
    category: "Action",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&q=80"
  },
  {
    id: 38,
    quote: "Keep your friends close, but your enemies closer.",
    movie: "The Godfather Part II",
    year: 1974,
    character: "Michael Corleone",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80"
  },
  {
    id: 39,
    quote: "Yo, Adrian!",
    movie: "Rocky",
    year: 1976,
    character: "Rocky Balboa",
    category: "Action",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&q=80"
  },
  {
    id: 40,
    quote: "I am Groot.",
    movie: "Guardians of the Galaxy",
    year: 2014,
    character: "Groot",
    category: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80"
  },
  {
    id: 41,
    quote: "We're not in Kansas anymore.",
    movie: "The Wizard of Oz",
    year: 1939,
    character: "Dorothy",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&q=80"
  },
  {
    id: 42,
    quote: "A martini. Shaken, not stirred.",
    movie: "Goldfinger",
    year: 1964,
    character: "James Bond",
    category: "Action",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&q=80"
  },
  {
    id: 43,
    quote: "I could've been a contender.",
    movie: "On the Waterfront",
    year: 1954,
    character: "Terry Malloy",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&q=80"
  },
  {
    id: 44,
    quote: "What we've got here is failure to communicate.",
    movie: "Cool Hand Luke",
    year: 1967,
    character: "Captain",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&q=80"
  },
  {
    id: 45,
    quote: "The truth? You can't handle the truth!",
    movie: "A Few Good Men",
    year: 1992,
    character: "Col. Nathan Jessup",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1200&q=80"
  },
  {
    id: 46,
    quote: "I have always depended on the kindness of strangers.",
    movie: "A Streetcar Named Desire",
    year: 1951,
    character: "Blanche DuBois",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&q=80"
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
    category: "Romance",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80"
  },
  {
    id: 49,
    quote: "This is the beginning of a beautiful friendship.",
    movie: "Casablanca",
    year: 1942,
    character: "Rick Blaine",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&q=80"
  },
  {
    id: 50,
    quote: "Remember, with great power comes great responsibility.",
    movie: "Spider-Man",
    year: 2002,
    character: "Uncle Ben",
    category: "Action",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&q=80"
  },
  {
    id: 51,
    quote: "The first rule of Fight Club is: You do not talk about Fight Club.",
    movie: "Fight Club",
    year: 1999,
    character: "Tyler Durden",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80"
  },
  {
    id: 52,
    quote: "I'm walking here! I'm walking here!",
    movie: "Midnight Cowboy",
    year: 1969,
    character: "Ratso Rizzo",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&q=80"
  },
  {
    id: 53,
    quote: "There's no crying in baseball!",
    movie: "A League of Their Own",
    year: 1992,
    character: "Jimmy Dugan",
    category: "Drama",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&q=80"
  },
  {
    id: 54,
    quote: "Fasten your seatbelts. It's going to be a bumpy night.",
    movie: "All About Eve",
    year: 1950,
    character: "Margo Channing",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&q=80"
  },
  {
    id: 55,
    quote: "I am Iron Man.",
    movie: "Iron Man",
    year: 2008,
    character: "Tony Stark",
    category: "Action",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80"
  },
  {
    id: 56,
    quote: "Bond. James Bond.",
    movie: "Dr. No",
    year: 1962,
    character: "James Bond",
    category: "Action",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&q=80"
  },
  {
    id: 57,
    quote: "I see now that the circumstances of one's birth are irrelevant; it is what you do with the gift of life that determines who you are.",
    movie: "Pokemon: The First Movie",
    year: 1998,
    character: "Mewtwo",
    category: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1472457897821-70d3819a0e24?w=1200&q=80"
  },
  {
    id: 58,
    quote: "Every time a bell rings, an angel gets his wings.",
    movie: "It's a Wonderful Life",
    year: 1946,
    character: "Zuzu Bailey",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80"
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
    category: "Sci-Fi",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80"
  }
]

interface LikeState {
  [key: number]: { liked: boolean; likes: number }
}

function ReelCard({
  quote,
  isActive,
  likeState,
  onLike,
}: {
  quote: typeof allQuotes[0]
  isActive: boolean
  likeState: { liked: boolean; likes: number }
  onLike: () => void
}) {
  const hasImage = !!quote.image

  return (
    <div className="relative w-full h-full snap-start snap-always flex-shrink-0">
      {/* Background - Image or Solid Color */}
      <div className="absolute inset-0">
        {hasImage ? (
          <>
            <img
              src={quote.image || "/placeholder.svg"}
              alt={quote.movie}
              className={cn(
                "w-full h-full object-cover transition-transform duration-1000",
                isActive && "scale-105"
              )}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/30" />
          </>
        ) : (
          <div className="w-full h-full bg-card">
            {/* Decorative elements for text-only cards */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-primary/5 blur-3xl" />
              <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-secondary/10 blur-3xl" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-border/20" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-border/10" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/40" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6 pb-24 md:p-12 md:pb-32">
        <div className="max-w-2xl">
          <Quote className="w-10 h-10 md:w-14 md:h-14 text-primary mb-4 md:mb-6 opacity-80" />
          <p className={cn(
            "font-serif text-2xl md:text-4xl lg:text-5xl text-foreground leading-tight mb-6 md:mb-8 text-balance transition-all duration-700",
            isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            {'"'}{quote.quote}{'"'}
          </p>
          <div className={cn(
            "transition-all duration-700 delay-150",
            isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            {quote.character && (
              <p className="text-muted-foreground text-base md:text-lg mb-2">— {quote.character}</p>
            )}
            <p className="text-primary font-medium text-lg md:text-xl">
              {quote.movie} <span className="text-muted-foreground">({quote.year})</span>
            </p>
            <span className="inline-block mt-3 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm">
              {quote.category}
            </span>
          </div>
        </div>
      </div>

      {/* Side Actions */}
      <div className={cn(
        "absolute right-4 md:right-8 bottom-32 md:bottom-40 flex flex-col items-center gap-6 transition-all duration-500",
        isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
      )}>
        <button
          onClick={onLike}
          className="flex flex-col items-center gap-1 group"
        >
          <div className="p-3 rounded-full bg-background/50 backdrop-blur-sm group-hover:bg-background/70 transition-colors">
            <Heart
              className={cn(
                "w-7 h-7 transition-all",
                likeState.liked ? "fill-primary text-primary scale-110" : "text-foreground"
              )}
            />
          </div>
          <span className="text-foreground text-sm font-medium">{likeState.likes}</span>
        </button>
        <button className="flex flex-col items-center gap-1 group">
          <div className="p-3 rounded-full bg-background/50 backdrop-blur-sm group-hover:bg-background/70 transition-colors">
            <Share2 className="w-7 h-7 text-foreground" />
          </div>
          <span className="text-foreground text-sm font-medium">Share</span>
        </button>
      </div>

      {/* Progress indicator */}
      <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 flex flex-col gap-1.5">
        {allQuotes.slice(0, 10).map((_, idx) => (
          <div
            key={idx}
            className={cn(
              "w-1 rounded-full transition-all duration-300",
              idx === allQuotes.findIndex(q => q.id === quote.id) % 10
                ? "h-8 bg-primary"
                : "h-2 bg-foreground/30"
            )}
          />
        ))}
      </div>
    </div>
  )
}

export default function ReelsPage() {
  const params = useParams()
  const router = useRouter()
  const startId = Number(params.id) || 1
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [likeStates, setLikeStates] = useState<LikeState>(() => {
    const initial: LikeState = {}
    allQuotes.forEach(q => {
      initial[q.id] = { liked: false, likes: Math.floor(Math.random() * 500) + 100 }
    })
    return initial
  })

  // Find starting index
  useEffect(() => {
    const idx = allQuotes.findIndex(q => q.id === startId)
    if (idx !== -1) {
      setActiveIndex(idx)
      // Scroll to the correct position
      if (containerRef.current) {
        containerRef.current.scrollTo({
          top: idx * window.innerHeight,
          behavior: "instant"
        })
      }
    }
  }, [startId])

  // Handle scroll snap detection
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollTop = container.scrollTop
      const height = window.innerHeight
      const newIndex = Math.round(scrollTop / height)
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < allQuotes.length) {
        setActiveIndex(newIndex)
        // Update URL without navigation
        window.history.replaceState(null, '', `/reels/${allQuotes[newIndex].id}`)
      }
    }

    container.addEventListener("scroll", handleScroll, { passive: true })
    return () => container.removeEventListener("scroll", handleScroll)
  }, [activeIndex])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "j") {
        e.preventDefault()
        navigateToIndex(activeIndex + 1)
      } else if (e.key === "ArrowUp" || e.key === "k") {
        e.preventDefault()
        navigateToIndex(activeIndex - 1)
      } else if (e.key === "Escape") {
        router.push("/")
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeIndex, router])

  const navigateToIndex = useCallback((index: number) => {
    if (index < 0 || index >= allQuotes.length) return
    setActiveIndex(index)
    containerRef.current?.scrollTo({
      top: index * window.innerHeight,
      behavior: "smooth"
    })
  }, [])

  const handleLike = (id: number) => {
    setLikeStates(prev => ({
      ...prev,
      [id]: {
        liked: !prev[id].liked,
        likes: prev[id].liked ? prev[id].likes - 1 : prev[id].likes + 1
      }
    }))
  }

  return (
    <div className="fixed inset-0 bg-background z-50">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 flex items-center justify-between">
        <button
          onClick={() => router.push("/")}
          className="p-2 rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/70 transition-colors"
        >
          <X className="w-6 h-6 text-foreground" />
        </button>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/50 backdrop-blur-sm">
          <span className="text-foreground text-sm font-medium">
            {activeIndex + 1} / {allQuotes.length}
          </span>
        </div>
      </div>

      {/* Navigation hints */}
      <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
        <button
          onClick={() => navigateToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          className="p-2 rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/70 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronUp className="w-5 h-5 text-foreground" />
        </button>
        <button
          onClick={() => navigateToIndex(activeIndex + 1)}
          disabled={activeIndex === allQuotes.length - 1}
          className="p-2 rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/70 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronDown className="w-5 h-5 text-foreground" />
        </button>
      </div>

      {/* Reels Container */}
      <div
        ref={containerRef}
        className="h-screen overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
        style={{ scrollSnapType: "y mandatory" }}
      >
        {allQuotes.map((quote, index) => (
          <div key={quote.id} className="h-screen w-full">
            <ReelCard
              quote={quote}
              isActive={index === activeIndex}
              likeState={likeStates[quote.id]}
              onLike={() => handleLike(quote.id)}
            />
          </div>
        ))}
      </div>

      {/* Bottom gradient */}
      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none z-40" />
    </div>
  )
}
