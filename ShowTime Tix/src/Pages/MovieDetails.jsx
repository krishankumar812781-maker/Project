import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
// ⚡ IMPORT: Your custom api instance
import api from "../api"; 

const MovieDetails = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null); // Initialize as null for loading state
  // ... other states (date, theater, time) remain the same

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        // ⚡ FIX: Fetch from YOUR backend database
        // Assuming your backend has a GET /api/movies/{id} endpoint
        // ⚡ FIX: Stop the execution if the ID is missing or literally the string "undefined"
        if (!id || id === "undefined") {
          console.error("Invalid Movie ID provided to URL");
          return;
        }
        const res = await api.get(`/movies/${id}`);
        setMovie(res.data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    };
    fetchMovieDetails();
  }, [id]);

  if (!movie) return <div className="text-center mt-20">Loading details...</div>;

  return (
    <div className="w-[92%] md:w-[85%] mx-auto mt-8 pb-16">
      <button onClick={() => navigate(-1)} className="text-red-500 font-medium mb-6">
        ← Back
      </button>

      {/* MOVIE CARD */}
      <div className="bg-white border rounded-2xl p-6 shadow flex flex-col md:flex-row gap-6 items-center">
        
        <img
          // ⚡ FIX: Use posterUrl and title (lowercase)
          src={movie.posterUrl || "https://via.placeholder.com/300x450?text=No+Poster"}
          alt={movie.title}
          className="w-48 h-64 rounded-xl object-cover"
        />

        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-1">{movie.title}</h1>
          {/* ⚡ FIX: movie.description contains the Plot in your DB */}
          <p className="text-gray-600 mb-4">{movie.description || "No description available."}</p>

          <h3 className="font-semibold mb-2">Cast</h3>
          <div className="flex gap-6 text-sm font-medium text-gray-700">
            {/* ⚡ TIP: You can eventually store cast in DB too */}
            <span>{movie.director || "Cast info coming soon"}</span>
          </div>
        </div>
      </div>

      {/* SHOWTIME SELECTION remains mostly the same ... */}
    </div>
  );
};

export default MovieDetails;