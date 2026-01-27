"use client"

import { Film, Search } from "lucide-react"
import { useState } from "react"

interface HeaderProps {
  onSearch: (query: string) => void
  onCategoryChange: (category: string) => void
  activeCategory: string
}

const categories = ["All", "Classic", "Action", "Drama", "Sci-Fi", "Romance"]

export function Header({ onSearch, onCategoryChange, activeCategory }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Film className="w-8 h-8 text-primary" />
            <h1 className="font-serif text-2xl md:text-3xl text-foreground">
              Cine<span className="text-primary">Quotes</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className={`relative transition-all duration-300 ${searchOpen ? 'w-64' : 'w-10'}`}>
              {searchOpen ? (
                <input
                  type="text"
                  placeholder="Search quotes..."
                  className="w-full bg-secondary text-foreground placeholder:text-muted-foreground px-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  onChange={(e) => onSearch(e.target.value)}
                  autoFocus
                  onBlur={() => setSearchOpen(false)}
                />
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
        <nav className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
