"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Quote, Share2, Play, Pause, Volume2, ChevronDown } from "lucide-react";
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
        animation: `pulse-wave ${0.5 + Math.random() * 0.5}s ease-in-out infinite alternate`,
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
}: {
  quote: QuoteT;
  isActive: boolean;
  audioClip?: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const quoteRef = useRef<HTMLDivElement | null>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [isBottom, setIsBottom] = useState(false);

  useEffect(() => {
    if (!audioClip) return;
    const audio = new Audio(audioClip);
    audio.loop = false;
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

  useEffect(() => {
    if (!isActive && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;
    const checkScroll = () => {
      setCanScroll(el.scrollHeight > el.clientHeight);
      setIsBottom(el.scrollTop + el.clientHeight >= el.scrollHeight - 2);
    };
    const timeout = setTimeout(checkScroll, 100);
    el.addEventListener("scroll", checkScroll);
    return () => {
      clearTimeout(timeout);
      el.removeEventListener("scroll", checkScroll);
    };
  }, [quote.quote, isActive]);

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
      console.error("Audio play failed:", err);
    }
  };

  const handleScrollClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = quoteRef.current;
    if (!el) return;
    if (isBottom) {
      el.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ top: el.clientHeight * 0.8, behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full h-full snap-start snap-always flex-shrink-0 group">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="w-full h-full bg-card">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-secondary/10 blur-3xl" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/40" />
          </div>
        </div>
      </div>

      {audioClip && <WaveformVisualizer isPlaying={isPlaying} />}

      {/* Content — use key={isActive} so animation replays each time card becomes active */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center p-6 pb-24 md:p-12 md:pb-32">
        <div className="max-w-2xl w-full">
          <Quote
            className={cn(
              "w-10 h-10 md:w-14 md:h-14 text-primary mb-4 md:mb-6 opacity-80",
              isActive && "animate-reel-in"
            )}
            // key forces re-animation on every activation
            key={`icon-${isActive}`}
          />

          <div
            className={cn(
              "relative w-full",
              canScroll ? "h-[45vh]" : "h-auto"
            )}
          >
            <div
              ref={quoteRef}
              className="h-full overflow-y-auto pr-2 scrollbar-hide"
            >
              {/* ✅ Key re-mounts element → CSS animation fires fresh every time */}
              <p
                key={`quote-${isActive}`}
                className="font-serif text-2xl lg:text-4xl text-foreground leading-tight mb-6 md:mb-8 whitespace-pre-line animate-reel-in"
              >
                {'"'}{quote.quote}{'"'}
              </p>
            </div>

            {canScroll && (
              <button
                onClick={handleScrollClick}
                className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 p-2 rounded-full bg-background/60 backdrop-blur-md border border-white/10 hover:scale-110 transition"
              >
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-foreground transition-transform",
                    isBottom && "rotate-180"
                  )}
                />
              </button>
            )}
          </div>

          {/* ✅ Same key trick for meta info */}
          <div key={`meta-${isActive}`} className="animate-reel-in-delayed">
            {quote.character && (
              <p className="text-muted-foreground text-base md:text-lg mb-2">
                — {quote.character}
              </p>
            )}
            <p className="text-primary font-medium text-lg md:text-xl">
              {quote.movie}{" "}
              <span className="text-muted-foreground">({quote.year})</span>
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
            className="pt-3 flex items-center justify-center z-30 cursor-pointer"
            onClick={togglePlay}
          >
            {!isPlaying ? (
              <div className="p-6 rounded-full bg-background/20 backdrop-blur-md border border-white/10 shadow-2xl hover:scale-105 transition-transform">
                <Play className="w-12 h-12 md:w-16 md:h-16 text-white fill-white" />
              </div>
            ) : (
              <div className="p-6 rounded-full bg-black/20 backdrop-blur-sm hover:scale-105 transition-transform">
                <Pause className="w-12 h-12 md:w-16 md:h-16 text-white fill-white" />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div
        key={`actions-${isActive}`}
        className={cn(
          "absolute right-4 z-[1000] md:right-8 bottom-32 md:bottom-40 flex flex-col items-center gap-6",
          "animate-reel-in-right"
        )}
      >
        <BookmarkButton quote={quote} size="lg" />
      </div>

      <style jsx global>{`
        @keyframes reel-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes reel-in-right {
          from {
            opacity: 0;
            transform: translateX(16px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-reel-in {
          animation: reel-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .animate-reel-in-delayed {
          animation: reel-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) 150ms both;
        }

        .animate-reel-in-right {
          animation: reel-in-right 0.5s cubic-bezier(0.22, 1, 0.36, 1) 200ms both;
        }

        @keyframes pulse-wave {
          0% { transform: scaleY(0.3); opacity: 0.5; }
          100% { transform: scaleY(1); opacity: 1; }
        }

        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { scrollbar-width: none; -ms-overflow-style: none; }
      `}</style>
    </div>
  );
}

export default ReelCard;



// "use client";

// import { useState, useRef, useEffect } from "react";
// import { cn } from "@/lib/utils";
// import { Quote, Play, Pause, Volume2, ChevronDown } from "lucide-react";
// import { BookmarkButton } from "@/components/bookmark-button";
// import { QuoteT } from "@/types/quote.type";

// const WaveformVisualizer = ({ isPlaying }: { isPlaying: boolean }) => {
//   if (!isPlaying) return null;

//   const bars = Array.from({ length: 40 }).map((_, i) => (
//     <div
//       key={i}
//       className="w-1 bg-primary/80 rounded-full"
//       style={{
//         height: `${Math.floor(Math.random() * 60) + 20}%`,
//         animation: `pulse-wave ${
//           0.5 + Math.random() * 0.5
//         }s ease-in-out infinite alternate`,
//         animationDelay: `${Math.random() * -1.5}s`,
//       }}
//     />
//   ));

//   return (
//     <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center px-4 md:px-8 pointer-events-none z-20">
//       <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-90" />
//       <div className="relative z-0 flex items-center justify-between w-full h-full max-w-3xl pb-6 gap-[2px]">
//         {bars}
//       </div>
//     </div>
//   );
// };

// function ReelCard({
//   quote,
//   isActive,
//   audioClip = "",
//   setInnerScrolling,
// }: {
//   quote: QuoteT;
//   isActive: boolean;
//   audioClip?: string;
//   setInnerScrolling?: (v: boolean) => void;
// }) {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const audioRef = useRef<HTMLAudioElement | null>(null);

//   const quoteRef = useRef<HTMLDivElement | null>(null);
//   const [canScroll, setCanScroll] = useState(false);
//   const [isBottom, setIsBottom] = useState(false);

//   // New state to handle entrance animation independently of scroll/active state
//   const [hasAnimated, setHasAnimated] = useState(false);

//   useEffect(() => {
//     // Trigger the animation shortly after component mount
//     const timer = setTimeout(() => {
//       setHasAnimated(true);
//     }, 100);
//     return () => clearTimeout(timer);
//   }, []);

//   useEffect(() => {
//     if (!audioClip) return;

//     const audio = new Audio(audioClip);

//     const handleEnded = () => {
//       audio.currentTime = 0;
//       setIsPlaying(false);
//     };

//     audio.addEventListener("ended", handleEnded);
//     audioRef.current = audio;

//     return () => {
//       audio.removeEventListener("ended", handleEnded);
//       audio.pause();
//       audio.src = "";
//     };
//   }, [audioClip]);

//   useEffect(() => {
//     if (!isActive && audioRef.current) {
//       audioRef.current.pause();
//       setIsPlaying(false);
//     }
//   }, [isActive]);

//   useEffect(() => {
//     const el = quoteRef.current;
//     if (!el) return;

//     const checkScroll = () => {
//       const hasOverflow = el.scrollHeight > el.clientHeight;
//       setCanScroll(hasOverflow);

//       const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
//       setIsBottom(atBottom);
//     };

//     const timeout = setTimeout(checkScroll, 100);

//     el.addEventListener("scroll", checkScroll);

//     return () => {
//       clearTimeout(timeout);
//       el.removeEventListener("scroll", checkScroll);
//     };
//   }, [quote.quote, isActive]);

//   useEffect(() => {
//     const el = quoteRef.current;
//     if (!el) return;

//     let startY = 0;

//     const onTouchStart = (e: TouchEvent) => {
//       startY = e.touches[0].clientY;
//       setInnerScrolling?.(true);
//     };

//     const onTouchEnd = () => {
//       setInnerScrolling?.(false);
//     };

//     const onTouchMove = (e: TouchEvent) => {
//       const currentY = e.touches[0].clientY;
//       const diff = startY - currentY;

//       const isScrollingDown = diff > 0;
//       const isScrollingUp = diff < 0;

//       const atTop = el.scrollTop <= 0;
//       const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;

//       if ((isScrollingDown && !atBottom) || (isScrollingUp && !atTop)) {
//         e.stopPropagation();
//       }
//     };

//     el.addEventListener("touchstart", onTouchStart, { passive: true });
//     el.addEventListener("touchend", onTouchEnd);
//     el.addEventListener("touchmove", onTouchMove, { passive: false });

//     return () => {
//       el.removeEventListener("touchstart", onTouchStart);
//       el.removeEventListener("touchend", onTouchEnd);
//       el.removeEventListener("touchmove", onTouchMove);
//     };
//   }, []);

//   const togglePlay = async (e: React.MouseEvent) => {
//     e.stopPropagation();

//     if (!audioRef.current || !audioClip) return;

//     try {
//       if (isPlaying) {
//         audioRef.current.pause();
//         setIsPlaying(false);
//       } else {
//         await audioRef.current.play();
//         setIsPlaying(true);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleScrollClick = (e: React.MouseEvent) => {
//     e.stopPropagation();

//     const el = quoteRef.current;
//     if (!el) return;

//     if (isBottom) {
//       el.scrollTo({ top: 0, behavior: "smooth" });
//     } else {
//       el.scrollBy({
//         top: el.clientHeight * 0.8,
//         behavior: "smooth",
//       });
//     }
//   };

//   // Animation Logic
//   const textTransition = "transition-all duration-700 ease-out";
//   const visibleState = "opacity-100 translate-x-6";
//   const hiddenState = "opacity-0 translate-x-0";

//   return (
//     <div className="relative w-full h-full snap-start snap-always flex-shrink-0 group">
//       {audioClip && <WaveformVisualizer isPlaying={isPlaying} />}

//       <div className="relative z-10 h-full flex flex-col justify-center items-center p-6 pb-24">
//         <div className="max-w-2xl w-full">
//           {/* Quote Icon Animation */}
//           <div className={cn(textTransition, hasAnimated ? visibleState : hiddenState)}>
//              <Quote className="w-10 h-10 text-primary mb-4 opacity-80" />
//           </div>

//           <div
//             className={cn(
//               "relative w-full overflow-hidden",
//               canScroll ? "h-[45vh]" : "h-auto"
//             )}
//           >
//             <div
//               ref={quoteRef}
//               className="h-full overflow-y-auto pr-2 scrollbar-hide overscroll-contain"
//             >
//               <p
//                 className={cn(
//                   "font-serif text-2xl lg:text-4xl text-foreground leading-tight mb-6 whitespace-pre-line",
//                   textTransition,
//                   hasAnimated ? visibleState : hiddenState
//                 )}
//               >
//                 "{quote.quote}"
//               </p>
//             </div>

//             {canScroll && (
//               <button
//                 onClick={handleScrollClick}
//                 className="absolute bottom-2 left-1/2 -translate-x-1/2 p-2 rounded-full bg-background/60 backdrop-blur-md"
//               >
//                 <ChevronDown
//                   className={cn(
//                     "w-5 h-5 transition-transform",
//                     isBottom && "rotate-180"
//                   )}
//                 />
//               </button>
//             )}
//           </div>

//           {/* Character Animation */}
//           <p 
//             className={cn(
//               "text-muted-foreground mt-4",
//               textTransition,
//               "delay-100", 
//               hasAnimated ? visibleState : hiddenState
//             )}
//           >
//             — {quote.character}
//           </p>

//           {/* Movie/Year Animation */}
//           <p 
//             className={cn(
//               "text-primary",
//               textTransition,
//               "delay-200", 
//               hasAnimated ? visibleState : hiddenState
//             )}
//           >
//             {quote.movie} ({quote.year})
//           </p>

//           {audioClip && (
//             <div
//               className="pt-3 flex items-center justify-center z-30 cursor-pointer"
//               onClick={togglePlay}
//             >
//               {!isPlaying ? (
//                 <div className="p-6 rounded-full bg-background/20 backdrop-blur-md border border-white/10 shadow-2xl hover:scale-105 transition-transform">
//                   <Play className="w-12 h-12 md:w-16 md:h-16 text-white fill-white" />
//                 </div>
//               ) : (
//                 <div className="p-6 rounded-full bg-black/20 backdrop-blur-sm hover:scale-105 transition-transform">
//                   <Pause className="w-12 h-12 md:w-16 md:h-16 text-white fill-white" />
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//       <div
//         className={cn(
//           "absolute right-4 z-[1000] md:right-8 bottom-32 md:bottom-40 flex flex-col items-center gap-6 transition-all duration-500",
//           isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
//         )}
//       >
//         <BookmarkButton quote={quote} size="lg" />
//       </div>
//       <style jsx global>{`
//         @keyframes pulse-wave {
//           0% {
//             transform: scaleY(0.3);
//             opacity: 0.5;
//           }
//           100% {
//             transform: scaleY(1);
//             opacity: 1;
//           }
//         }

//         .scrollbar-hide::-webkit-scrollbar {
//           display: none;
//         }
//         .scrollbar-hide {
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//         }
//       `}</style>
//     </div>
//   );
// }

// export default ReelCard;

/**
 * @old_version
 */

// "use client";

// import { useState, useRef, useEffect } from "react";
// import { cn } from "@/lib/utils";
// import { Quote, Share2, Play, Pause, Volume2, ChevronDown } from "lucide-react";
// import { BookmarkButton } from "@/components/bookmark-button";
// import { QuoteT } from "@/types/quote.type";

// const WaveformVisualizer = ({ isPlaying }: { isPlaying: boolean }) => {
//   if (!isPlaying) return null;

//   const bars = Array.from({ length: 40 }).map((_, i) => (
//     <div
//       key={i}
//       className="w-1 bg-primary/80 rounded-full"
//       style={{
//         height: `${Math.floor(Math.random() * 60) + 20}%`,
//         animation: `pulse-wave ${
//           0.5 + Math.random() * 0.5
//         }s ease-in-out infinite alternate`,
//         animationDelay: `${Math.random() * -1.5}s`,
//       }}
//     />
//   ));

//   return (
//     <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center px-4 md:px-8 pointer-events-none z-20">
//       <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-90" />
//       <div className="relative z-0 flex items-center justify-between w-full h-full max-w-3xl pb-6 gap-[2px]">
//         {bars}
//       </div>
//     </div>
//   );
// };

// function ReelCard({
//   quote,
//   isActive,
//   audioClip = "",
// }: {
//   quote: QuoteT;
//   isActive: boolean;
//   audioClip?: string;
// }) {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const audioRef = useRef<HTMLAudioElement | null>(null);

//   // 🔥 Scroll state
//   const quoteRef = useRef<HTMLDivElement | null>(null);
//   const [canScroll, setCanScroll] = useState(false);
//   const [isBottom, setIsBottom] = useState(false);

//   // 🎧 Audio setup (FIXED)
//   useEffect(() => {
//     if (!audioClip) return;

//     const audio = new Audio(audioClip);
//     audio.loop = false;

//     const handleEnded = () => {
//       // 🔥 Reset + update UI
//       audio.currentTime = 0;
//       setIsPlaying(false);
//     };

//     audio.addEventListener("ended", handleEnded);

//     audioRef.current = audio;

//     return () => {
//       audio.removeEventListener("ended", handleEnded);
//       audio.pause();
//       audio.src = "";
//     };
//   }, [audioClip]);

//   // 🔥 Pause when card inactive
//   useEffect(() => {
//     if (!isActive && audioRef.current) {
//       audioRef.current.pause();
//       setIsPlaying(false);
//     }
//   }, [isActive]);

//   // 🔥 Scroll detection
//   useEffect(() => {
//     const el = quoteRef.current;
//     if (!el) return;

//     const checkScroll = () => {
//       const hasOverflow = el.scrollHeight > el.clientHeight;
//       setCanScroll(hasOverflow);

//       const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
//       setIsBottom(atBottom);
//     };

//     const timeout = setTimeout(checkScroll, 100);

//     el.addEventListener("scroll", checkScroll);

//     return () => {
//       clearTimeout(timeout);
//       el.removeEventListener("scroll", checkScroll);
//     };
//   }, [quote.quote, isActive]);

//   // 🎧 Toggle play (SAFE)
//   const togglePlay = async (e: React.MouseEvent) => {
//     e.stopPropagation();

//     if (!audioRef.current || !audioClip) return;

//     try {
//       if (isPlaying) {
//         audioRef.current.pause();
//         setIsPlaying(false);
//       } else {
//         await audioRef.current.play();
//         setIsPlaying(true);
//       }
//     } catch (err) {
//       console.error("Audio play failed:", err);
//     }
//   };

//   // 🔥 Scroll button
//   const handleScrollClick = (e: React.MouseEvent) => {
//     e.stopPropagation();

//     const el = quoteRef.current;
//     if (!el) return;

//     if (isBottom) {
//       el.scrollTo({ top: 0, behavior: "smooth" });
//     } else {
//       el.scrollBy({
//         top: el.clientHeight * 0.8,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className="relative w-full h-full snap-start snap-always flex-shrink-0 group">
//       {/* Background */}
//       <div className="absolute inset-0">
//         <div className="w-full h-full bg-card">
//           <div className="absolute inset-0 overflow-hidden">
//             <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-primary/5 blur-3xl" />
//             <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-secondary/10 blur-3xl" />
//             <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/40" />
//           </div>
//         </div>
//       </div>

//       {audioClip && <WaveformVisualizer isPlaying={isPlaying} />}

//       {/* Content */}
//       <div className="relative z-10 h-full flex flex-col justify-center items-center p-6 pb-24 md:p-12 md:pb-32">
//         <div className="max-w-2xl w-full">
//           <Quote className="w-10 h-10 md:w-14 md:h-14 text-primary mb-4 md:mb-6 opacity-80" />

//           {/* Scrollable Quote */}
//           <div
//             className={`relative ${
//               canScroll ? "h-[45vh]" : "h-auto"
//             } w-full overflow-hidden`}
//           >
//             <div
//               ref={quoteRef}
//               className="h-full overflow-y-auto pr-2 scrollbar-hide"
//             >
//               <p
//                 className={cn(
//                   "font-serif text-2xl lg:text-4xl text-foreground leading-tight mb-6 md:mb-8 whitespace-pre-line transition-all duration-700",
//                   isActive
//                     ? "opacity-100 translate-y-0"
//                     : "opacity-0 translate-y-4"
//                 )}
//               >
//                 {'"'}
//                 {quote.quote}
//                 {'"'}
//               </p>
//             </div>

//             {canScroll && (
//               <button
//                 onClick={handleScrollClick}
//                 className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 p-2 rounded-full bg-background/60 backdrop-blur-md border border-white/10 hover:scale-110 transition"
//               >
//                 <ChevronDown
//                   className={cn(
//                     "w-5 h-5 text-foreground transition-transform",
//                     isBottom && "rotate-180"
//                   )}
//                 />
//               </button>
//             )}
//           </div>

//           <div
//             className={cn(
//               "transition-all duration-700 delay-150",
//               isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
//             )}
//           >
//             {quote.character && (
//               <p className="text-muted-foreground text-base md:text-lg mb-2">
//                 — {quote.character}
//               </p>
//             )}

//             <p className="text-primary font-medium text-lg md:text-xl">
//               {quote.movie}{" "}
//               <span className="text-muted-foreground">({quote.year})</span>
//             </p>

//             <span className="inline-block mt-3 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm">
//               {quote.category}
//             </span>

//             {audioClip && (
//               <div className="flex items-center gap-2 text-muted-foreground text-sm mt-4">
//                 <Volume2 className="w-4 h-4" />
//                 <span>Audio Available</span>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Play Button */}
//         {audioClip && (
//           <div
//             className="pt-3 flex items-center justify-center z-30 cursor-pointer"
//             onClick={togglePlay}
//           >
//             {!isPlaying ? (
//               <div className="p-6 rounded-full bg-background/20 backdrop-blur-md border border-white/10 shadow-2xl hover:scale-105 transition-transform">
//                 <Play className="w-12 h-12 md:w-16 md:h-16 text-white fill-white" />
//               </div>
//             ) : (
//               <div className="p-6 rounded-full bg-black/20 backdrop-blur-sm hover:scale-105 transition-transform">
//                 <Pause className="w-12 h-12 md:w-16 md:h-16 text-white fill-white" />
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Actions */}
//       <div
//         className={cn(
//           "absolute right-4 z-[1000] md:right-8 bottom-32 md:bottom-40 flex flex-col items-center gap-6 transition-all duration-500",
//           isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
//         )}
//       >
//         <BookmarkButton quote={quote} size="lg" />
//       </div>

//       <style jsx global>{`
//         @keyframes pulse-wave {
//           0% {
//             transform: scaleY(0.3);
//             opacity: 0.5;
//           }
//           100% {
//             transform: scaleY(1);
//             opacity: 1;
//           }
//         }

//         .scrollbar-hide::-webkit-scrollbar {
//           display: none;
//         }
//         .scrollbar-hide {
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//         }
//       `}</style>
//     </div>
//   );
// }

// export default ReelCard;
