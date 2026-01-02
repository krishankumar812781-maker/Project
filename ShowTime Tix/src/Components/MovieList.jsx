import { Link } from "react-router-dom";
import { useState, useMemo } from "react";
import { useData } from "../context/DataContext"; // ⚡ Using our custom hook
import { FaStar } from "react-icons/fa";

const MovieList = () => {
  const { movies, loading } = useData();
  const [activeFilter, setActiveFilter] = useState("All");

  // ⚡ Dynamic Category Extraction using Set
  const categories = useMemo(() => {
    if (!movies || movies.length === 0) return ["All"];
    
    const genreSet = new Set();
    movies.forEach(movie => {
      if (movie.genre) {
        // OMDB genres are often "Action, Sci-Fi, Drama"
        movie.genre.split(",").forEach(g => genreSet.add(g.trim()));
      }
    });
    
    // Convert Set back to Array and sort alphabetically
    return ["All", ...Array.from(genreSet).sort()];
  }, [movies]);

  if (loading) return <h2 className="text-center mt-20 text-gray-500 animate-pulse">Loading movies...</h2>;

  // Filter logic
  const filteredMovies = movies.filter((movie) =>
    activeFilter === "All" ? true : movie.genre?.includes(activeFilter)
  );

  return (
    <div className="w-[92%] md:w-[90%] lg:w-[85%] mx-auto mt-16">
      <h2 className="text-3xl font-black mb-8 tracking-tighter text-gray-900 uppercase">
        Now <span className="text-red-500">Showing</span>
      </h2>

      <div className="flex gap-10">
        {/* Sidebar - Dynamically Generated Filters */}
        <aside className="w-[200px] hidden md:block">
          <h3 className="text-xs font-black mb-4 text-gray-400 uppercase tracking-widest">
            Filter By Genre
          </h3>
          <div className="flex flex-col gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`w-full text-left px-4 py-2.5 text-sm font-bold rounded-lg transition-all duration-200
                  ${activeFilter === cat
                    ? "bg-red-500 text-white shadow-lg translate-x-1"
                    : "text-gray-600 hover:bg-gray-100"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </aside>

        {/* Movie Grid */}
        <div className="flex-1">
          {filteredMovies.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 pb-20">
              {filteredMovies.map((movie) => (
                <Link to={`/movie/${movie.id}`} key={movie.id} className="group">
                  <div className="relative rounded-2xl overflow-hidden shadow-sm group-hover:shadow-2xl transition-all duration-500">
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => (e.target.src = "https://via.placeholder.com/300x450?text=Poster+Not+Available")}
                    />
                    
                    {/* Rating Badge */}
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 border border-white/20">
                      <FaStar className="text-yellow-400 text-xs" />
                      <span className="text-white text-[10px] font-bold">{movie.rating || "8.0"}</span>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                       <button className="w-full bg-white text-black py-2 rounded-lg text-xs font-black uppercase">Book Now</button>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-bold text-gray-900 group-hover:text-red-500 transition-colors truncate">
                      {movie.title}
                    </h3>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
                      {movie.genre?.split(",")[0]} • {movie.runtime || "2h 15m"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-gray-100 rounded-3xl">
               <p className="text-gray-400 font-bold uppercase tracking-widest">No movies found in this genre</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieList;