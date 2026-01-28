"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Heart, Quote, Share2, Play, Pause, Volume2 } from "lucide-react"
import { QUOTES } from "@/database/dbQuotes"

const WaveformVisualizer = ({ isPlaying }: { isPlaying: boolean }) => {
  if (!isPlaying) return null

  const bars = Array.from({ length: 40 }).map((_, i) => (
    <div
      key={i}
      className="w-1 bg-primary/80 rounded-full"
      style={{
        height: `${Math.floor(Math.random() * 60) + 20}%`,
        animation: `pulse-wave ${0.5 + Math.random() * 0.5}s ease-in-out infinite alternate`,
        animationDelay: `${Math.random() * -1.5}s`
      }}
    />
  ))

  return (
    <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center px-4 md:px-8 pointer-events-none z-20">
      <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-90" />
      <div className="relative z-0 flex items-center justify-between w-full h-full max-w-3xl pb-6 gap-[2px]">
        {bars}
      </div>
    </div>
  )
}

function ReelCard({
  quote,
  isActive,
  likeState,
  onLike,
  audioClip="https://firebasestorage.googleapis.com/v0/b/dev-apps-d84cb.appspot.com/o/cvibes%2FAntonio%20Vivaldi%2FA.%20Vivaldi_%20Mottetto%20%C2%ABIn%20furore%20iustissimae%20irae%C2%BB%20RV%20626%20(64%20kbps).mp3?alt=media", // Pass the MP3 URL here
}: {
  quote: QuoteT
  isActive: boolean
  likeState: { liked: boolean; likes: number }
  onLike: () => void
  audioClip?: string
}) {
  // const hasImage = !!quote.image
  const hasImage = false
  
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (audioClip) {
      
      audioRef.current = new Audio(audioClip)
      // Optional: Loop audio for reels
      audioRef.current.loop = true 

      // Cleanup on unmount
      return () => {
        if (audioRef.current) {
          audioRef.current.pause()
          audioRef.current.src = ""
        }
      }
    }
  }, [audioClip])

  // Handle Active State (Pause when scrolling away)
  useEffect(() => {
    if (!isActive && isPlaying && audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }, [isActive, isPlaying])

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation() // Prevent triggering card clicks
    if (!audioRef.current || !audioClip) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  return (
    <div className="relative w-full h-full snap-start snap-always flex-shrink-0 group">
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

      {audioClip && <WaveformVisualizer isPlaying={isPlaying} />}

      <div className="relative z-10 h-full flex flex-col justify-center items-center p-6 pb-24 md:p-12 md:pb-32">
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
            {audioClip && (
                <div className="flex items-center gap-2 text-muted-foreground text-sm mt-4">
                    <Volume2 className="w-4 h-4" />
                    <span>Audio Available</span>
                </div>
            )}
          </div>
        </div>
        {audioClip && (
        <div
          className="pt-3 flex items-center justify-center z-30 transition-opacity duration-300 cursor-pointer"
          onClick={togglePlay}
        >
          {!isPlaying ? (
            <div className="p-6 rounded-full bg-background/20 backdrop-blur-md border border-white/10 shadow-2xl animate-in fade-in zoom-in duration-300 hover:scale-105 transition-transform">
              <Play className="w-12 h-12 md:w-16 md:h-16 text-white fill-white" />
            </div>
          ) : (
            <div className="p-6 rounded-full bg-black/20 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity hover:scale-105 transition-transform">
              <Pause className="w-12 h-12 md:w-16 md:h-16 text-white fill-white" />
            </div>
          )}
        </div>
      )}
      </div>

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
        {QUOTES.slice(0,10).map((_, idx) => (
          <div
            key={idx}
            className={cn(
              "w-1 rounded-full transition-all duration-300",
              idx === QUOTES.findIndex(q => q.id === quote.id) % 10 ? "h-8 bg-primary" : "h-2 bg-foreground/30"
            )}
          />
        ))}
      </div>
      
      <style jsx global>{`
        @keyframes pulse-wave {
          0% { transform: scaleY(0.3); opacity: 0.5; }
          100% { transform: scaleY(1); opacity: 1; }
        }
      `}</style>
    </div>
  )
}

export default ReelCard