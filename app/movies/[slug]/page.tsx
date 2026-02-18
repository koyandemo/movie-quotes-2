import Link from "next/link";
import type { Metadata } from "next";
import { MOVIES } from "@/database/movies";
import { Header } from "@/components/header";
import Quotes from "@/app/_components/Quotes";
import { getQuotesByMovie } from "@/api/movie";
import { WEB_SITE_DOMAIN } from "@/lib/utils";

interface MovieDetailProps {
  params: {
    slug: string;
  };
}

// 🔥 Dynamic SEO
export async function generateMetadata({
  params,
}: MovieDetailProps): Promise<Metadata> {
  const {slug} = await params;
  const movie = MOVIES.find((m) => m.slug === slug);

  if (!movie) {
    return { title: "Movie Not Found" };
  }

  const title = `${movie.name} (${movie.year}) Quotes & Audio`;
  const description = `Explore the best quotes from ${movie.name} (${movie.year}), directed by ${movie.director}. Discover iconic movie lines, dialogues, and audio clips from this ${movie.categories.join(
    ", "
  )} film.`;

  const url = `${WEB_SITE_DOMAIN}/movie/${movie.slug}`;

  return {
    title,
    description,
    keywords: [
      `${movie.name} quotes`,
      `${movie.name} famous quotes`,
      `${movie.name} movie lines`,
      `${movie.name} dialogue`,
      `${movie.name} quotes audio`,
      `${movie.name} sound clips`,
      ...movie.categories.map((c:string) => `${c} movie quotes`),
    ],
    openGraph: {
      title,
      description,
      url,
      type: "article",
      images: [
        {
          url: movie.poster,
          width: 1200,
          height: 630,
          alt: `${movie.name} poster`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [movie.poster],
    },
    alternates: {
      canonical: url,
    },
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

  // 🔥 Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Movie",
    name: movie.name,
    datePublished: movie.year,
    director: {
      "@type": "Person",
      name: movie.director,
    },
    productionCompany: {
      "@type": "Organization",
      name: movie.production,
    },
    image: movie.poster,
    genre: movie.categories,
    description: movie.description,
    url: `${WEB_SITE_DOMAIN}/movie/${movie.slug}`,
  };

  return (
    <main className="min-h-screen bg-background">
      {/* 🔥 JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <section className="max-w-7xl mx-auto px-4 pb-16">
        {/* Your UI unchanged */}
        <div className="mt-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 flex justify-center md:justify-start">
              <div className="relative w-64 md:w-80 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl border-4 border-gray-800">
                <img
                  src={movie.poster}
                  alt={`${movie.name} Poster`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col justify-center pt-8 md:pt-24">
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

              <div className="flex flex-wrap gap-2 mb-8">
                {movie.categories.map((cat: string, index: number) => (
                  <span key={index} className="tag">
                    {cat}
                  </span>
                ))}
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-3">
                  Synopsis
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {movie.description}
                </p>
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




// import Link from "next/link";
// import { MOVIES } from "@/database/movies";
// import { Header } from "@/components/header";
// import Quotes from "@/app/_components/Quotes";
// import { getQuotesByMovie } from "@/api/movie";

// interface MovieDetailProps {
//   params: {
//     slug: string;
//   };
// }

// const MovieDetail = async ({ params }: MovieDetailProps) => {
//   const { slug } = await params;
//   const movie = MOVIES.find((m) => m.slug === slug);

//   if (!movie) {
//     return (
//       <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
//         <div className="text-center">
//           <h1 className="text-4xl font-bold mb-4">Movie Not Found</h1>
//           <Link href="/" className="text-blue-400 hover:underline">
//             Go back to Home
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const filteredQuotes = getQuotesByMovie(movie.id);

//   return (
//     <main className="min-h-screen bg-background">
//       <Header />
//       <section className="max-w-7xl mx-auto px-4 pb-16">
//         <div className="mt-10 relative z-10">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {/* Left Column: Poster */}
//             <div className="md:col-span-1 flex justify-center md:justify-start">
//               <div className="relative w-64 md:w-80 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl border-4 border-gray-800">
//                 <img
//                   src={movie.poster}
//                   alt={`${movie.name} Poster`}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             </div>

//             {/* Right Column: Movie Info */}
//             <div className="md:col-span-2 flex flex-col justify-center pt-8 md:pt-24">
//               {/* Title and Year */}
//               <div className="mb-4">
//                 <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-2">
//                   {movie.name}
//                 </h1>
//                 <div className="flex items-center gap-4 text-gray-400 text-lg">
//                   <span>{movie.year}</span>
//                   <span>•</span>
//                   <span>{movie.director}</span>
//                 </div>
//               </div>

//               {/* Categories / Tags */}
//               <div className="flex flex-wrap gap-2 mb-8">
//                 {movie.categories.map((cat:string, index:number) => (
//                   <span
//                     key={index}
//                     className="px-3 py-1 bg-gray-800 text-blue-400 text-xs font-semibold uppercase tracking-wider rounded-full border border-gray-700"
//                   >
//                     {cat}
//                   </span>
//                 ))}
//               </div>

//               {/* Description */}
//               <div className="mb-8">
//                 <h3 className="text-xl font-semibold text-white mb-3">
//                   Synopsis
//                 </h3>
//                 <p className="text-gray-300 leading-relaxed text-lg">
//                   {movie.description}
//                 </p>
//               </div>

//               {/* Production Info (Metadata Grid) */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 bg-gray-900/50 rounded-xl border border-gray-800">
//                 <div>
//                   <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">
//                     Production
//                   </p>
//                   <p className="text-white font-medium">{movie.production}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">
//                     Director
//                   </p>
//                   <p className="text-white font-medium">{movie.director}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="mt-30">
//           <Quotes movieSlug={slug} filteredQuotes={filteredQuotes} />
//         </div>
//       </section>
//     </main>
//   );
// };

// export default MovieDetail;
