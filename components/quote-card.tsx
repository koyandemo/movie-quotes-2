"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Quote, Heart, Share2, Play } from "lucide-react"
import { cn } from "@/lib/utils"

interface QuoteCardProps {
  id: number
  quote: string
  movie: string
  year: number
  character?: string
  image?: string
}

export function QuoteCard({ id, quote, movie, year, character, image }: QuoteCardProps) {
  const router = useRouter()
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(Math.floor(Math.random() * 500) + 100)

  const handleLike = () => {
    setLiked(!liked)
    setLikes(prev => liked ? prev - 1 : prev + 1)
  }

  const openReels = () => {
    router.push(`/reels/${id}`)
  }

  if (image) {
    return (
      <div 
        className="group relative overflow-hidden rounded-lg aspect-[4/5] cursor-pointer"
        onClick={openReels}
      >
        <img
          src={image || "/placeholder.svg"}
          alt={movie}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-80" />
        {/* Play indicator on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="p-4 rounded-full bg-primary/90 backdrop-blur-sm">
            <Play className="w-8 h-8 text-primary-foreground fill-primary-foreground" />
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <Quote className="w-8 h-8 text-primary mb-4 opacity-80" />
          <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed mb-4 text-balance">
            {'"'}{quote}{'"'}
          </p>
          <div className="flex items-center justify-between">
            <div>
              {character && (
                <p className="text-muted-foreground text-sm mb-1">— {character}</p>
              )}
              <p className="text-primary font-medium">
                {movie} <span className="text-muted-foreground">({year})</span>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleLike}
                className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
              >
                <Heart
                  className={cn(
                    "w-5 h-5 transition-all",
                    liked && "fill-primary text-primary scale-110"
                  )}
                />
                <span className="text-sm">{likes}</span>
              </button>
              <button className="text-muted-foreground hover:text-primary transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="group relative overflow-hidden aspect-[4/5] rounded-lg bg-card border border-border p-6 hover:border-primary/50 transition-all duration-300 cursor-pointer"
      onClick={openReels}
    >
      {/* Play indicator on hover */}
      {/* <div className="absolute inset-0 flex flex-col justify-end p-6"> */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="p-2 rounded-full bg-primary/90">
          <Play className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
        </div>
      </div>
      <Quote className="w-8 h-8 text-primary mb-4 opacity-60" />
      <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed mb-6 text-balance">
        {'"'}{quote}{'"'}
      </p>
      <div className="flex items-center justify-between">
        <div>
          {character && (
            <p className="text-muted-foreground text-sm mb-1">— {character}</p>
          )}
          <p className="text-primary font-medium">
            {movie} <span className="text-muted-foreground">({year})</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleLike}
            className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
          >
            <Heart
              className={cn(
                "w-5 h-5 transition-all",
                liked && "fill-primary text-primary scale-110"
              )}
            />
            <span className="text-sm">{likes}</span>
          </button>
          <button className="text-muted-foreground hover:text-primary transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
    // </div>
  )
}
