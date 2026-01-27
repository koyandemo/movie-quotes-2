"use client"

import { Quote } from "lucide-react"

export function Hero() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
      <div className="max-w-4xl mx-auto px-4 text-center relative">
        <Quote className="w-12 h-12 text-primary mx-auto mb-6 opacity-60" />
        <h2 className="font-serif text-4xl md:text-6xl text-foreground mb-6 text-balance">
          Words that defined
          <span className="text-primary block mt-2">cinema history</span>
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Explore the most iconic, memorable, and powerful quotes from the greatest films ever made.
        </p>
      </div>
    </section>
  )
}
