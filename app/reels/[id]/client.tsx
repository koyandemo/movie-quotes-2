"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { X, ChevronUp, ChevronDown} from "lucide-react";
import ReelCard from "../_components/ReelCard";
import { QUOTES } from "@/database/dbQuotes";

interface ReelsPageClientProps {
  startId: number;
}

export default function ReelsPageClient({ startId }: ReelsPageClientProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInitialScrollRef = useRef(true);
  
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Store the quotes array locally to ensure consistency
  const quotesRef = useRef([...QUOTES]);

  // Find starting index
  useEffect(() => {
    const idx = quotesRef.current.findIndex(q => q.id === startId);
    if (idx !== -1) {
      // Update active index
      setActiveIndex(idx);
      
      // Wait for the state update to propagate before scrolling
      setTimeout(() => {
        if (containerRef.current) {
          // Temporarily disable scroll handling during initial positioning
          isInitialScrollRef.current = true;
          containerRef.current.scrollTo({
            top: idx * window.innerHeight,
            behavior: "instant"
          });
          // Reset the initial scroll flag after a brief moment
          setTimeout(() => {
            isInitialScrollRef.current = false;
          }, 100);
        }
      }, 50);
    }
  }, [startId])

  // Handle scroll snap detection
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      // Skip updating URL during initial scroll positioning
      if (isInitialScrollRef.current) {
        return;
      }
      
      const scrollTop = container.scrollTop;
      const height = window.innerHeight;
      const newIndex = Math.round(scrollTop / height);
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < quotesRef.current.length) {
        setActiveIndex(newIndex);
        // Update URL without navigation
        window.history.replaceState(null, '', `/reels/${quotesRef.current[newIndex].id}`);
      }
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [activeIndex]);

  const navigateToIndex = useCallback((index: number) => {
    if (index < 0 || index >= quotesRef.current.length) return;
    setActiveIndex(index);
    containerRef.current?.scrollTo({
      top: index * window.innerHeight,
      behavior: "smooth"
    });
    // Update URL when navigating programmatically
    window.history.replaceState(null, '', `/reels/${quotesRef.current[index].id}`);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "j") {
        e.preventDefault();
        navigateToIndex(activeIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "k") {
        e.preventDefault();
        navigateToIndex(activeIndex - 1);
      } else if (e.key === "Escape") {
        router.push("/");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, router, navigateToIndex]);

  return (
    <div className="fixed inset-0 bg-background z-50">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 flex items-center justify-between">
        <button
          onClick={() => router.push("/")}
          className="p-2 cursor-pointer rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/70 transition-colors"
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
          className="p-2 rounded-full  bg-background/50 backdrop-blur-sm hover:bg-background/70 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronUp className="w-5 h-5 text-foreground" />
        </button>
        <button
          onClick={() => navigateToIndex(activeIndex + 1)}
          disabled={activeIndex === quotesRef.current.length - 1}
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
        {quotesRef.current.map((quote, index) => (
          <div key={quote.id} className="h-screen w-full">
            <ReelCard
              quote={quote}
              isActive={index === activeIndex}
            />
          </div>
        ))}
      </div>
    </div>
  )
}