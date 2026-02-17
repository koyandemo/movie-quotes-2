import { Heart} from "lucide-react";
import BookmarksPageClient from "./client";
import { WEB_SITE_DOMAIN, WEB_SITE_NAME } from "@/lib/utils";

export async function generateMetadata() {
  return {
    title: `My Bookmarks - ${WEB_SITE_NAME}`,
    description: 'View and manage your saved favorite movie quotes. Access your personal collection of iconic cinema moments.',
    openGraph: {
      title: `My Bookmarks - ${WEB_SITE_NAME}`,
      description: 'View and manage your saved favorite movie quotes',
      type: 'website',
      url: `${WEB_SITE_DOMAIN}/bookmarks`,
    },
    twitter: {
      card: 'summary',
      title: `My Bookmarks - ${WEB_SITE_NAME}`,
      description: 'View and manage your saved favorite movie quotes',
    },
  };
}

export default function BookmarksPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-primary" />
              <h1 className="font-serif text-2xl md:text-3xl text-foreground">
                My <span className="text-primary">Bookmarks</span>
              </h1>
            </div>
            <a href="/" className="text-sm text-primary hover:underline">
              Back to Quotes
            </a>
          </div>
        </div>
      </header>
      
      <BookmarksPageClient />
      
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            {WEB_SITE_NAME} — Celebrating the art of cinema through words
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <a href="/terms" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Terms of Use
            </a>
            <a href="/privacy" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}