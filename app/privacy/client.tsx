"use client";

import Link from "next/link";
import { Header } from "@/components/header";
import { useState } from "react";

export default function PrivacyClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Search functionality would be implemented here
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    // Category filtering would be implemented here
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        activeCategory={activeCategory}
      />
      <main className="container max-w-4xl mx-auto px-4 py-8">
        <div className="mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Privacy Policy
          </h1>
          
          <div className="prose prose-gray max-w-none dark:prose-invert">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Information We Collect</h2>
              <p className="mb-4 text-muted-foreground">
                CineQuotes does not collect personal information from users except for what is stored locally in your browser's 
                storage. We use browser localStorage to save your bookmarked quotes for your convenience.
              </p>
              <p className="mb-4 text-muted-foreground">
                The data stored locally includes only the quote information that you choose to bookmark and does not contain 
                any personally identifiable information.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">How We Use Your Information</h2>
              <p className="mb-4 text-muted-foreground">
                Any data stored locally is used solely to provide you with the bookmarking functionality, allowing you to 
                save and access your favorite movie quotes across visits to our site.
              </p>
              <p className="mb-4 text-muted-foreground">
                We do not share, sell, or transmit any personal information to third parties.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Local Storage</h2>
              <p className="mb-4 text-muted-foreground">
                The bookmarking feature uses your browser's localStorage to save your preferred quotes. This data remains 
                entirely on your device and is not transmitted to any servers.
              </p>
              <p className="mb-4 text-muted-foreground">
                You can clear this data at any time by clearing your browser's local storage or by removing bookmarks 
                through our interface.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Third-Party Services</h2>
              <p className="mb-4 text-muted-foreground">
                CineQuotes may use analytics services to improve our platform and understand user engagement. These 
                services may collect anonymous usage data but do not identify individual users.
              </p>
              <p className="mb-4 text-muted-foreground">
                We do not integrate with social media platforms or third-party services that would require sharing 
                personal information.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Security</h2>
              <p className="mb-4 text-muted-foreground">
                Since we do not collect or store personal information on our servers, security risks related to 
                personal data are minimized. The only data stored is in your browser's local storage.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Children's Privacy</h2>
              <p className="mb-4 text-muted-foreground">
                Our service does not address anyone under the age of 13. We do not knowingly collect personal 
                information from children under 13 years of age.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting 
                the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section className="mt-12 pt-6 border-t border-border">
              <p className="text-muted-foreground italic">
                Last updated: {new Date().toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                <Link href="/" className="text-primary hover:underline">
                  Return to Homepage
                </Link>
                <span className="mx-2">|</span>
                <Link href="/terms" className="text-primary hover:underline">
                  Terms of Use
                </Link>
              </p>
            </section>
          </div>
        </div>
      </main>
      
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            CineQuotes — Celebrating the art of cinema through words
          </p>
        </div>
      </footer>
    </div>
  );
}