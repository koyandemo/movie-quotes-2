"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { useParams, useRouter } from "next/navigation"
import { X, ChevronUp, ChevronDown} from "lucide-react"
import ReelCard from "../_components/ReelCard"
import { QUOTES } from "@/database/dbQuotes"

interface LikeState {
  [key: number]: { liked: boolean; likes: number }
}


export default function ReelsPage() {
  const params = useParams()
  const router = useRouter()
  const startId = Number(params.id) || 1
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [likeStates, setLikeStates] = useState<LikeState>(() => {
    const initial: LikeState = {}
    QUOTES.forEach(q => {
      initial[q.id] = { liked: false, likes: Math.floor(Math.random() * 500) + 100 }
    })
    return initial
  })

  // Find starting index
  useEffect(() => {
    const idx = QUOTES.findIndex(q => q.id === startId)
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
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < QUOTES.length) {
        setActiveIndex(newIndex)
        // Update URL without navigation
        window.history.replaceState(null, '', `/reels/${QUOTES[newIndex].id}`)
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
    if (index < 0 || index >= QUOTES.length) return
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
        {/* <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/50 backdrop-blur-sm">
          <span className="text-foreground text-sm font-medium">
            {activeIndex + 1} / {allQuotes.length}
          </span>
        </div> */}
      </div>

      {/* Navigation hints */}
      <div className="fixed hidden right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
        <button
          onClick={() => navigateToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          className="p-2 rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/70 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronUp className="w-5 h-5 text-foreground" />
        </button>
        <button
          onClick={() => navigateToIndex(activeIndex + 1)}
          disabled={activeIndex === QUOTES.length - 1}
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
        {QUOTES.map((quote, index) => (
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
