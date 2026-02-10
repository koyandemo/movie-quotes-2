"use client";

import { Search, ChevronDown, Check, Heart } from "lucide-react";
import { useState } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Link from "next/link";
import Image from "next/image";

interface HeaderProps {
  allowSearch: boolean;
  onSearch?: (query: string) => void;
  onCategoryChange?: (category: string) => void;
  activeCategory?: string;
}

const categories = ["All", "Classic", "Action", "Drama", "Sci-Fi", "Romance"];

export function Header({
  allowSearch,
  onSearch,
  onCategoryChange,
  activeCategory,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href={"/"} className="flex items-center gap-2">
            <Image alt="logo" width={30} height={30} src={"/logo_white.png"} />
            <h1 className="font-serif text-2xl md:text-3xl text-foreground">
              Cine<span className="text-primary">Quotes</span>
            </h1>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/bookmarks"
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
            >
              <Heart className="w-4 h-4" />
              <span>Bookmarks</span>
            </Link>
            <div className="flex gap-4">
              <Link
                href="/terms"
                className="text-sm text-muted-foreground hover:text-primary"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="text-sm text-muted-foreground hover:text-primary"
              >
                Privacy
              </Link>
            </div>
            {allowSearch && (
              <div className="flex items-center gap-2 md:gap-4">
                {/* Search Bar */}
                <div
                  className={`relative transition-all duration-300 ${
                    searchOpen ? "w-64" : "w-10"
                  }`}
                >
                  {searchOpen && onSearch ? (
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

                {/* Category Dropdown */}
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger asChild>
                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 gap-2">
                      {activeCategory}
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </button>
                  </DropdownMenu.Trigger>

                  <DropdownMenu.Portal>
                    <DropdownMenu.Content
                      align="end"
                      sideOffset={4}
                      className="z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
                    >
                      {categories.map((category) => (
                        <DropdownMenu.Item
                          key={category}
                          onSelect={() =>
                            onCategoryChange && onCategoryChange(category)
                          }
                          className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                        >
                          <span className="flex-1">{category}</span>
                          {activeCategory === category && (
                            <Check className="h-4 w-4 text-primary" />
                          )}
                        </DropdownMenu.Item>
                      ))}
                    </DropdownMenu.Content>
                  </DropdownMenu.Portal>
                </DropdownMenu.Root>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
