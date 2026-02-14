import Link from "next/link";
import { MOVIES } from "@/database/movies";
import { Header } from "@/components/header";
import Quotes from "@/app/_components/Quotes";
import { QUOTES } from "@/database/dbQuotes";
import { getQuotesByMovie } from "@/api/movie";

interface MovieDetailProps {
  params: {
    slug: string;
  };
}

const MovieDetail = async ({ params }: MovieDetailProps) => {
  const { slug } = await params;
  const movie = MOVIES.find((m) => m.slug === slug);

  if (!movie) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Movie Not Found</h1>
          <Link href="/" className="text-blue-400 hover:underline">
            Go back to Home
          </Link>
        </div>
      </div>
    );
  }

  const filteredQuotes = getQuotesByMovie(movie.id);

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="mt-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Column: Poster */}
            <div className="md:col-span-1 flex justify-center md:justify-start">
              <div className="relative w-64 md:w-80 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl border-4 border-gray-800">
                <img
                  src={movie.poster}
                  alt={`${movie.name} Poster`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column: Movie Info */}
            <div className="md:col-span-2 flex flex-col justify-center pt-8 md:pt-24">
              {/* Title and Year */}
              <div className="mb-4">
                <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-2">
                  {movie.name}
                </h1>
                <div className="flex items-center gap-4 text-gray-400 text-lg">
                  <span>{movie.year}</span>
                  <span>•</span>
                  <span>{movie.director}</span>
                </div>
              </div>

              {/* Categories / Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {movie.categories.map((cat, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-800 text-blue-400 text-xs font-semibold uppercase tracking-wider rounded-full border border-gray-700"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-3">
                  Synopsis
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {movie.description}
                </p>
              </div>

              {/* Production Info (Metadata Grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 bg-gray-900/50 rounded-xl border border-gray-800">
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">
                    Production
                  </p>
                  <p className="text-white font-medium">{movie.production}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">
                    Director
                  </p>
                  <p className="text-white font-medium">{movie.director}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold transition-colors flex items-center gap-2">
                  <span>▶</span> Watch Trailer
                </button>
                <button className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-bold transition-colors">
                  + Add to List
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-30">
          <Quotes movieSlug={slug} filteredQuotes={filteredQuotes} />
        </div>
      </section>
    </main>
  );
};

export default MovieDetail;
