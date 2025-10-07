import { useEffect, useState } from 'react';
import { X, Star, Calendar, Clock, Users } from 'lucide-react';
import { getMovieDetails } from '../services/imdbApi';

export const MovieDetail = ({ imdbId, onClose }) => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      const data = await getMovieDetails(imdbId);
      setMovie(data);
      setLoading(false);
    };

    fetchDetails();
  }, [imdbId]);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
        <div className="bg-slate-800 rounded-xl p-8 max-w-md w-full text-center">
          <p className="text-white text-xl mb-4">Movie details not found</p>
          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-50 overflow-y-auto">
      <div className="min-h-screen p-4 flex items-center justify-center">
        <div className="bg-slate-900 rounded-xl max-w-4xl w-full shadow-2xl border border-slate-700 my-8">
          <div className="relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 bg-slate-800/90 hover:bg-slate-700 text-white p-2 rounded-full transition"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid md:grid-cols-[300px,1fr] gap-6 p-6">
              <div className="relative">
                <div className="aspect-[2/3] rounded-lg overflow-hidden bg-slate-800">
                  {movie.poster && movie.poster !== 'N/A' ? (
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-600 text-6xl">
                      🎬
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {movie.title}
                  </h1>
                  {movie.rating && movie.rating !== 'N/A' && (
                    <div className="flex items-center gap-2 text-yellow-500 text-xl font-semibold">
                      <Star className="w-6 h-6 fill-current" />
                      <span>{movie.rating}/10</span>
                    </div>
                  )}
                </div>

                {movie.plot && movie.plot !== 'No plot available' && (
                  <div>
                    <h3 className="text-slate-400 text-sm font-semibold uppercase mb-2">
                      Plot
                    </h3>
                    <p className="text-white leading-relaxed">{movie.plot}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  {movie.year && (
                    <div className="flex items-center gap-3 text-slate-300">
                      <Calendar className="w-5 h-5 text-blue-500" />
                      <div>
                        <div className="text-xs text-slate-500">Year</div>
                        <div className="font-medium">{movie.year}</div>
                      </div>
                    </div>
                  )}

                  {movie.runtime && movie.runtime !== 'N/A' && (
                    <div className="flex items-center gap-3 text-slate-300">
                      <Clock className="w-5 h-5 text-blue-500" />
                      <div>
                        <div className="text-xs text-slate-500">Runtime</div>
                        <div className="font-medium">{movie.runtime}</div>
                      </div>
                    </div>
                  )}

                  {movie.director && movie.director !== 'N/A' && (
                    <div className="flex items-center gap-3 text-slate-300">
                      <Users className="w-5 h-5 text-blue-500" />
                      <div>
                        <div className="text-xs text-slate-500">Director</div>
                        <div className="font-medium">{movie.director}</div>
                      </div>
                    </div>
                  )}

                  {movie.type && movie.type !== 'N/A' && (
                    <div className="flex items-center gap-3 text-slate-300">
                      <div>
                        <div className="text-xs text-slate-500">Type</div>
                        <div className="font-medium capitalize">{movie.type.replace(/([A-Z])/g, ' $1').trim()}</div>
                      </div>
                    </div>
                  )}
                </div>

                {movie.genre && (
                  <div>
                    <h3 className="text-slate-400 text-sm font-semibold uppercase mb-2">
                      Genres
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {movie.genre.split(',').map((genre, index) => (
                        <span
                          key={index}
                          className="bg-slate-800 px-3 py-1 rounded-full text-sm text-slate-300"
                        >
                          {genre.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {movie.actors && movie.actors !== 'N/A' && (
                  <div>
                    <h3 className="text-slate-400 text-sm font-semibold uppercase mb-2">
                      Cast
                    </h3>
                    <p className="text-white">{movie.actors}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
