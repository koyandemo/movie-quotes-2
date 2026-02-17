"use client";

import { useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-[1000] bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href={"/"}
              className="flex items-center gap-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <Image
                alt="logo"
                width={30}
                height={30}
                src={"/logo_white.png"}
              />
              <h1 className="font-serif text-xl text-foreground">
                Movie<span className="text-primary">QuotesVibe</span>
              </h1>
            </Link>

            {/* Desktop Navigation (Hidden on mobile) */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="/bookmarks"
                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
              >
                <Heart className="w-4 h-4" />
                {/* <span>Bookmarks</span> */}
              </Link>
              {/* <div className="flex gap-4">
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
              </div> */}
            </div>

            {/* Mobile Hamburger Button (Hidden on desktop) */}
            <button
              className="md:hidden p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 z-[60] h-full w-64 bg-background shadow-xl transform transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col p-6 gap-6 mt-16">
          <Link
            href="/bookmarks"
            className="flex items-center gap-3 text-lg text-foreground hover:text-primary"
            onClick={() => setIsMenuOpen(false)}
          >
            <Heart className="w-5 h-5" />
            <span>Bookmarks</span>
          </Link>

          <div className="h-px w-full bg-border" />

          <Link
            href="/terms"
            className="text-lg text-muted-foreground hover:text-primary"
            onClick={() => setIsMenuOpen(false)}
          >
            Terms
          </Link>
          <Link
            href="/privacy"
            className="text-lg text-muted-foreground hover:text-primary"
            onClick={() => setIsMenuOpen(false)}
          >
            Privacy
          </Link>
        </div>
      </div>
    </>
  );
}
