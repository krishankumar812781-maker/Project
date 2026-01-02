import { useState } from 'react';
import { searchOmdb, importMovie } from '../api'; 
import { useAuth } from '../context/AuthContext'; 
import { useData } from '../context/DataContext'; // ⚡ Added to sync global movie list

const AdminAddMovie = () => {
    const { user } = useAuth();
    const { refreshMovies } = useData(); // ⚡ Get the refresh function
    
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [importingId, setImportingId] = useState(null);

    // 1. Search OMDb via your Backend
    const handleSearch = async () => {
        if (!searchTerm.trim()) return;
        setLoading(true);
        try {
            const res = await searchOmdb(searchTerm);
            setResults(res.data || []);
        } catch (err) {
            console.error(err);
            if (err.response?.status === 403) {
                alert("Access Denied: You must be an Admin to search the OMDb registry.");
            } else {
                alert("Search failed. Please try again later.");
            }
        } finally {
            setLoading(false);
        }
    };

    // 2. Import Movie to your local Database
    const handleImport = async (imdbId) => {
        setImportingId(imdbId); 
        try {
            await importMovie(imdbId);
            
            // ⚡ 1. Tell the DataContext to fetch the updated list from DB
            await refreshMovies(); 
            
            alert("Movie successfully added to your theater database!");
            
            // ⚡ 2. Remove from search results so Admin doesn't import twice
            setResults(prev => prev.filter(m => m.imdbID !== imdbId));
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Import failed. This movie might already exist.");
        } finally {
            setImportingId(null);
        }
    };

    return (
        <div className="p-8 bg-white min-h-screen">
            {/* Page Header */}
            <div className="mb-8">
                <h2 className="text-3xl font-black text-gray-900 border-l-8 border-[#DC143C] pl-4">
                    MOVIE <span className="text-[#DC143C]">CATALOG</span>
                </h2>
                <p className="text-gray-500 mt-2">Import official movie data from the global OMDb registry.</p>
            </div>

            {/* Search Bar Section */}
            <div className="flex gap-0 mb-10 max-w-3xl shadow-sm">
                <input 
                    type="text" 
                    className="flex-1 border-2 border-gray-200 p-4 rounded-l-lg text-black focus:outline-none focus:border-[#DC143C] transition-all"
                    placeholder="Search titles (e.g., Inception, The Batman)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button 
                    onClick={handleSearch} 
                    className="bg-[#DC143C] text-white px-10 py-4 rounded-r-lg font-bold hover:bg-red-700 disabled:bg-gray-300 transition-all uppercase tracking-widest"
                    disabled={loading}
                >
                    {loading ? "Searching..." : "Search"}
                </button>
            </div>

            {/* Movie Results Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                {results.map((movie) => (
                    <div key={movie.imdbID} className="group bg-white border border-gray-100 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col">
                        <div className="relative overflow-hidden">
                            <img 
                                src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"} 
                                alt={movie.Title} 
                                className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-500" 
                            />
                            <div className="absolute top-2 right-2 bg-[#DC143C] text-white text-[10px] font-bold px-2 py-1 rounded">
                                {movie.Year}
                            </div>
                        </div>
                        
                        <div className="p-5 flex-1 flex flex-col justify-between">
                            <h4 className="text-sm font-bold text-gray-800 line-clamp-2 mb-4" title={movie.Title}>
                                {movie.Title}
                            </h4>
                            
                            <button 
                                onClick={() => handleImport(movie.imdbID)}
                                disabled={importingId === movie.imdbID}
                                className={`w-full border-2 font-black py-2 rounded-lg transition-all duration-300 uppercase text-[10px] tracking-wider ${
                                    importingId === movie.imdbID 
                                    ? "bg-gray-100 border-gray-300 text-gray-400" 
                                    : "border-[#DC143C] text-[#DC143C] hover:bg-[#DC143C] hover:text-white"
                                }`}
                            >
                                {importingId === movie.imdbID ? "Importing..." : "Add to Database"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {!loading && results.length === 0 && (
                <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-gray-100 rounded-3xl bg-gray-50/50">
                    <div className="text-6xl mb-4 opacity-20">🎞️</div>
                    <p className="text-gray-400 font-medium">Search for a movie to populate your catalog.</p>
                </div>
            )}
        </div>
    );
};

export default AdminAddMovie;