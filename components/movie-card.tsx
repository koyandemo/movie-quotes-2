"use client";

import { useRouter } from "next/navigation";
import { Quote, Share2, Play } from "lucide-react";
import { MovieT } from "@/types/movie.type";

export function MovieCard({name,slug,year,director,categories,description,production,poster }:MovieT) {
  const router = useRouter();

  const openReels = () => {
    router.push(`/movies/${slug}`);
  };

  return (
    <div
      className="group relative overflow-hidden aspect-[4/5] rounded-lg bg-card border border-border p-6 hover:border-primary/50 transition-all duration-300 cursor-pointer"
      onClick={openReels}
    >
      <img
        src={poster || "/placeholder.svg"}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-transparent opacity-90" />
      {/* Play indicator on hover */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="p-4 rounded-full bg-primary/90 backdrop-blur-sm">
          <Play className="w-8 h-8 text-primary-foreground fill-primary-foreground" />
        </div>
      </div>
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <Quote className="w-8 h-8 text-primary mb-4 opacity-80" />
        <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed mb-4 text-balance">
          {'"'}
          {name}
          {'"'}
        </p>
        <div className="flex items-center justify-between">
          <div>
            {production && (
              <p className="text-muted-foreground text-sm mb-2">
                — {production}
              </p>
            )}
            {/* <p className="text-primary font-medium text-sm mb-2">
              <span className="text-gray-10">{categories.join(",")}</span>
            </p> */}
            {/* <p className="text-primary font-medium text-sm mb-2">
              <span className="text-gray-50">({description})</span>
            </p> */}
            <p className="text-primary font-medium mb-2">
              {director} <span className="text-muted-foreground">({year})</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-muted-foreground hover:text-primary transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
