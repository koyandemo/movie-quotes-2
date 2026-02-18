"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import ReelCard from "@/app/reels/_components/ReelCard";
import { QuoteT } from "@/types/quote.type";
import BackBtn from "@/components/back-btn";

export default function ReelsPageClient({
  startId,
  quotes,
}: {
  startId: number;
  quotes: QuoteT[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInitialScrollRef = useRef(true);
  const isInnerScrollingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const quotesRef = useRef([...quotes]);

  // Initial scroll
  useEffect(() => {
    const idx = quotesRef.current.findIndex(q => q.id === startId);
    if (idx !== -1) {
      setActiveIndex(idx);

      setTimeout(() => {
        containerRef.current?.scrollTo({
          top: idx * window.innerHeight,
          behavior: "auto",
        });

        setTimeout(() => {
          isInitialScrollRef.current = false;
        }, 100);
      }, 50);
    }
  }, [startId]);

  // Scroll handling
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (isInitialScrollRef.current || isInnerScrollingRef.current) return;

      const scrollTop = container.scrollTop;
      const height = window.innerHeight;

      // 🔥 smoother detection
      const newIndex = Math.floor((scrollTop + height * 0.5) / height);

      if (
        newIndex !== activeIndex &&
        newIndex >= 0 &&
        newIndex < quotesRef.current.length
      ) {
        setActiveIndex(newIndex);
        window.history.replaceState(
          null,
          "",
          `/reels/${quotesRef.current[newIndex].id}`
        );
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
      behavior: "smooth",
    });

    window.history.replaceState(
      null,
      "",
      `/reels/${quotesRef.current[index].id}`
    );
  }, []);

  return (
    <div className="fixed inset-0 bg-background z-50">
      <BackBtn />

      {/* Controls */}
      <div className="fixed hidden md:flex right-4 top-1/2 -translate-y-1/2 z-50 flex-col gap-2">
        <button onClick={() => navigateToIndex(activeIndex - 1)}>
          <ChevronUp />
        </button>
        <button onClick={() => navigateToIndex(activeIndex + 1)}>
          <ChevronDown />
        </button>
      </div>

      <div
        ref={containerRef}
        className="h-screen overflow-y-scroll snap-y snap-mandatory scrollbar-hide touch-pan-y"
      >
        {quotesRef.current.map((quote, index) => (
          <div key={quote.id} className="h-screen w-full">
            <ReelCard
              quote={quote}
              audioClip={quote.audioClip || ""}
              isActive={index === activeIndex}
              setInnerScrolling={(v) =>
                (isInnerScrollingRef.current = v)
              }
            />
          </div>
        ))}
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          scrollbar-width: none;
        }

        .overscroll-contain {
          overscroll-behavior: contain;
        }

        html,
        body {
          overscroll-behavior-y: none;
        }
      `}</style>
    </div>
  );
}
