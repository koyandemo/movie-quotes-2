"use client";

import Link from "next/link";
import { Header } from "@/components/header";
import { useState } from "react";

export default function TermsClient() {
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
            Terms of Use & Copyright Policy
          </h1>
          
          <div className="prose prose-gray max-w-none dark:prose-invert">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Copyright Notice & Fair Use Disclaimer</h2>
              <p className="mb-4 text-muted-foreground">
                All movie quotes featured on CineQuotes are the intellectual property of their respective copyright holders. 
                These quotes are used for educational and appreciation purposes under fair use doctrine.
              </p>
              <p className="mb-4 text-muted-foreground">
                CineQuotes does not claim ownership of any movie quotes, characters, or related intellectual property. 
                All content remains the exclusive property of the original copyright holders, including but not limited to 
                film studios, production companies, screenwriters, and other rights holders.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Respect for Creators</h2>
              <p className="mb-4 text-muted-foreground">
                We deeply respect the creative work of screenwriters, directors, actors, and all filmmakers who bring these 
                memorable quotes to life. Our platform aims to celebrate and preserve cinematic history by highlighting 
                the powerful impact of well-crafted dialogue in film.
              </p>
              <p className="mb-4 text-muted-foreground">
                This website serves as a tribute to the artistry of screenwriting and filmmaking, encouraging users to 
                explore and appreciate the original works from which these quotes originate.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Terms of Use</h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>All content is provided for informational and educational purposes only</li>
                <li>The use of movie quotes is intended to promote appreciation for cinema and screenwriting</li>
                <li>We encourage users to support original content creators by watching the full movies</li>
                <li>CineQuotes does not monetize content in a way that competes with copyright holders</li>
                <li>Any commercial use of the content on this site is strictly prohibited</li>
                <li>Users may not reproduce, distribute, or commercially exploit the content without permission</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Voice Cloning and Audio Content</h2>
              <p className="mb-4 text-muted-foreground">
                Where audio clips are provided, these are either licensed appropriately or used under fair use for 
                brief illustrative purposes. We do not engage in voice cloning or synthetic voice generation 
                that would misrepresent actual performers.
              </p>
              <p className="mb-4 text-muted-foreground">
                Any audio content is provided solely to enhance the user experience and appreciation of the 
                original performances, not to replace or infringe upon the rights of the original creators.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">User Responsibilities</h2>
              <p className="mb-4 text-muted-foreground">
                By using this service, users agree to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Respect the intellectual property rights of content creators</li>
                <li>Not reproduce or redistribute content in violation of copyright laws</li>
                <li>Use the platform responsibly and ethically</li>
                <li>Support original content creators by engaging with their work</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">DMCA Compliance</h2>
              <p className="mb-4 text-muted-foreground">
                CineQuotes respects the intellectual property rights of others and complies with the 
                Digital Millennium Copyright Act (DMCA). If you believe your copyrighted work has been 
                improperly reproduced on our site, please contact us immediately with specific details.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We reserve the right to update these terms at any time. Continued use of the site after 
                changes constitutes acceptance of the updated terms.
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