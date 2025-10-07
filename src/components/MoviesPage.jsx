import { useState, useEffect } from "react";
import { Film, LogOut, Loader2 } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { MovieCard } from "./MovieCard";
import { MovieDetail } from "./MovieDetail";
import { fetchMovies, searchMovies } from "../services/imdbApi";
import { useAuth } from "../context/AuthContext";

export const MoviesPage = () => {
  const [allMovies, setAllMovies] = useState([]); // store all movies
  const [visibleMovies, setVisibleMovies] = useState([]); // movies shown on screen
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const { logout } = useAuth();

  const MOVIES_PER_LOAD = 8;

  // Load all movies initially (only once)
  const loadAllMovies = async () => {
    setLoading(true);
    try {
      const { movies } = await fetchMovies(); // API returns full list
      setAllMovies(movies);
      // Show only first batch
      setVisibleMovies(movies.slice(0, MOVIES_PER_LOAD));
      setHasMore(movies.length > MOVIES_PER_LOAD);
    } catch (error) {
      console.error("Error loading movies:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.body.classList.add("bg-slate-900");
    loadAllMovies();
  }, []);

  // Load more movies on click
  const handleLoadMore = () => {
    const nextCount = visibleMovies.length + MOVIES_PER_LOAD;
    const newVisible = allMovies.slice(0, nextCount);
    setVisibleMovies(newVisible);
    if (newVisible.length >= allMovies.length) setHasMore(false);
  };

  // Search handler
  const handleSearch = async (query) => {
    if (!query.trim()) {
      // Reset to full movie list
      setIsSearching(false);
      setHasMore(allMovies.length > MOVIES_PER_LOAD);
      setVisibleMovies(allMovies.slice(0, MOVIES_PER_LOAD));
      return;
    }

    setIsSearching(true);
    setLoading(true);
    try {
      const { movies: searchResults } = await searchMovies(query);
      setVisibleMovies(searchResults);
      setHasMore(false); // disable load more during search
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white transition-all duration-300">
      {/* HEADER */}
      <header className="bg-slate-900/70 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Film className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">Movie Database</h1>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
          <SearchBar onSearch={handleSearch} />
        </div>
      </header>

      {/* MOVIES GRID */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        {loading && visibleMovies.length === 0 ? (
          <div className="flex items-center justify-center py-32">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
          </div>
        ) : visibleMovies.length === 0 ? (
          <div className="text-center py-32">
            <div className="text-6xl mb-4">🎬</div>
            <h2 className="text-2xl font-bold mb-2">No movies found</h2>
            <p className="text-slate-400">Try searching for something else</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {visibleMovies.map((movie, index) => (
                <div
                  key={movie.imdb_id}
                  className="animate-fadeIn"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <MovieCard
                    movie={movie}
                    onClick={() => setSelectedMovieId(movie.imdb_id)}
                  />
                </div>
              ))}
            </div>

            {/* LOAD MORE BUTTON */}
            {!isSearching && hasMore && (
              <div className="flex justify-center mt-12 mb-8">
                <button
                  onClick={handleLoadMore}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-200 shadow-lg hover:shadow-xl flex items-center gap-2"
                >
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* MOVIE DETAIL MODAL */}
      {selectedMovieId && (
        <MovieDetail
          imdbId={selectedMovieId}
          onClose={() => setSelectedMovieId(null)}
        />
      )}
    </div>
  );
};
