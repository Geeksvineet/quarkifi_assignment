import { Star, Calendar } from 'lucide-react';

export const MovieCard = ({ movie, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 border border-slate-700 hover:border-blue-500"
    >
      <div className="relative aspect-[3/3] bg-slate-900">
        {movie.poster && movie.poster !== 'N/A' ? (
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="450"%3E%3Crect fill="%23334155" width="300" height="450"/%3E%3Ctext fill="%23cbd5e1" font-family="Arial" font-size="24" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-600">
            <span className="text-4xl">🎬</span>
          </div>
        )}
        {movie.rating && movie.rating !== 'N/A' && (
          <div className="absolute top-3 right-3 bg-yellow-500 text-slate-900 px-2 py-1 rounded-lg flex items-center gap-1 font-semibold text-sm">
            <Star className="w-4 h-4 fill-current" />
            {movie.rating}
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-white font-bold text-lg mb-2 line-clamp-2 min-h-[3.5rem]">
          {movie.title}
        </h3>

        <div className="flex items-center justify-between text-slate-400 text-sm">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{movie.year}</span>
          </div>
          {movie.genre && (
            <span className="bg-slate-700 px-2 py-1 rounded text-xs">
              {movie.genre}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
