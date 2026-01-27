import { QUOTES } from "@/database/dbQuotes";
import { cn } from "@/lib/utils";
import { Heart, Quote, Share2 } from "lucide-react";

function ReelCard({
    quote,
    isActive,
    likeState,
    onLike,
  }: {
    quote: QuoteT
    isActive: boolean
    likeState: { liked: boolean; likes: number }
    onLike: () => void
  }) {
    // const hasImage = !!quote.image
    const hasImage = false
  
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
          {QUOTES.slice(0, 10).map((_, idx) => (
            <div
              key={idx}
              className={cn(
                "w-1 rounded-full transition-all duration-300",
                idx === QUOTES.findIndex(q => q.id === quote.id) % 10
                  ? "h-8 bg-primary"
                  : "h-2 bg-foreground/30"
              )}
            />
          ))}
        </div>
      </div>
    )
  }

export default ReelCard  