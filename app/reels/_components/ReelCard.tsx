"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Quote, Play, Pause, Volume2, ChevronDown } from "lucide-react";
import { BookmarkButton } from "@/components/bookmark-button";
import { QuoteT } from "@/types/quote.type";

const WaveformVisualizer = ({ isPlaying }: { isPlaying: boolean }) => {
  if (!isPlaying) return null;

  const bars = Array.from({ length: 40 }).map((_, i) => (
    <div
      key={i}
      className="w-1 bg-primary/80 rounded-full"
      style={{
        height: `${Math.floor(Math.random() * 60) + 20}%`,
        animation: `pulse-wave ${
          0.5 + Math.random() * 0.5
        }s ease-in-out infinite alternate`,
        animationDelay: `${Math.random() * -1.5}s`,
      }}
    />
  ));

  return (
    <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center px-4 md:px-8 pointer-events-none z-20">
      <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-90" />
      <div className="relative z-0 flex items-center justify-between w-full h-full max-w-3xl pb-6 gap-[2px]">
        {bars}
      </div>
    </div>
  );
};

function ReelCard({
  quote,
  isActive,
  audioClip = "",
  setInnerScrolling,
}: {
  quote: QuoteT;
  isActive: boolean;
  audioClip?: string;
  setInnerScrolling?: (v: boolean) => void;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const quoteRef = useRef<HTMLDivElement | null>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [isBottom, setIsBottom] = useState(false);

  // 🎧 Audio setup
  useEffect(() => {
    if (!audioClip) return;

    const audio = new Audio(audioClip);

    const handleEnded = () => {
      audio.currentTime = 0;
      setIsPlaying(false);
    };

    audio.addEventListener("ended", handleEnded);
    audioRef.current = audio;

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
      audio.src = "";
    };
  }, [audioClip]);

  // Pause when inactive
  useEffect(() => {
    if (!isActive && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  // 🔥 Scroll detection
  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;

    const checkScroll = () => {
      const hasOverflow = el.scrollHeight > el.clientHeight;
      setCanScroll(hasOverflow);

      const atBottom =
        el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
      setIsBottom(atBottom);
    };

    const timeout = setTimeout(checkScroll, 100);

    el.addEventListener("scroll", checkScroll);

    return () => {
      clearTimeout(timeout);
      el.removeEventListener("scroll", checkScroll);
    };
  }, [quote.quote, isActive]);

  // 🔥 Prevent parent scroll on mobile
  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;

    let startY = 0;

    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      setInnerScrolling?.(true);
    };

    const onTouchEnd = () => {
      setInnerScrolling?.(false);
    };

    const onTouchMove = (e: TouchEvent) => {
      const currentY = e.touches[0].clientY;
      const diff = startY - currentY;

      const isScrollingDown = diff > 0;
      const isScrollingUp = diff < 0;

      const atTop = el.scrollTop <= 0;
      const atBottom =
        el.scrollTop + el.clientHeight >= el.scrollHeight - 1;

      if (
        (isScrollingDown && !atBottom) ||
        (isScrollingUp && !atTop)
      ) {
        e.stopPropagation();
      }
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  const togglePlay = async (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!audioRef.current || !audioClip) return;

    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleScrollClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    const el = quoteRef.current;
    if (!el) return;

    if (isBottom) {
      el.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      el.scrollBy({
        top: el.clientHeight * 0.8,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-full h-full snap-start snap-always flex-shrink-0 group">
      {audioClip && <WaveformVisualizer isPlaying={isPlaying} />}

      <div className="relative z-10 h-full flex flex-col justify-center items-center p-6 pb-24">
        <div className="max-w-2xl w-full">
          <Quote className="w-10 h-10 text-primary mb-4 opacity-80" />

          {/* Scrollable */}
          <div
            className={cn(
              "relative w-full overflow-hidden",
              canScroll ? "h-[45vh]" : "h-auto"
            )}
          >
            <div
              ref={quoteRef}
              className="h-full overflow-y-auto pr-2 scrollbar-hide overscroll-contain"
            >
              <p
                className={cn(
                  "font-serif text-2xl text-foreground leading-tight mb-6 whitespace-pre-line transition-all duration-700",
                  isActive
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                )}
              >
                "{quote.quote}"
              </p>
            </div>

            {canScroll && (
              <button
                onClick={handleScrollClick}
                className="absolute bottom-2 left-1/2 -translate-x-1/2 p-2 rounded-full bg-background/60 backdrop-blur-md"
              >
                <ChevronDown
                  className={cn(
                    "w-5 h-5 transition-transform",
                    isBottom && "rotate-180"
                  )}
                />
              </button>
            )}
          </div>

          <p className="text-muted-foreground mt-4">
            — {quote.character}
          </p>

          <p className="text-primary">
            {quote.movie} ({quote.year})
          </p>

          {audioClip && (
            <div className="mt-4 cursor-pointer" onClick={togglePlay}>
              {isPlaying ? <Pause /> : <Play />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReelCard;

