const API_BASE = "https://api.imdbapi.dev";

// export const fetchMovies = async (page = 1, limit = 12) => {
//   try {
//     const response = await fetch(`${API_BASE}/titles?page=${page}&limit=${limit}`);
//     if (!response.ok) throw new Error('Failed to fetch movies');

//     const data = await response.json();

//     return {
//       movies: (data.titles || []).map(movie => ({
//         imdb_id: movie.id,
//         title: movie.primaryTitle,
//         year: movie.startYear?.toString() || 'N/A',
//         poster: movie.primaryImage?.url || '',
//         rating: movie.rating?.aggregateRating?.toString() || 'N/A',
//         genre: movie.genres?.[0] || '',
//         plot: movie.plot || ''
//       })),
//       hasMore: data.titles?.length === limit
//     };
//   } catch (error) {
//     console.error('Error fetching movies:', error);
//     return { movies: [], hasMore: false };
//   }
// };

export const fetchMovies = async (page = 1, limit = 12) => {
  try {
    const response = await fetch(
      `${API_BASE}/titles?page=${page}&limit=${limit}`
    );
    if (!response.ok) throw new Error("Failed to fetch movies");

    const data = await response.json();

    return {
      movies: (data.titles || []).map((movie) => ({
        imdb_id: movie.id,
        title: movie.primaryTitle,
        year: movie.startYear?.toString() || "N/A",
        poster: movie.primaryImage?.url || "",
        rating: movie.rating?.aggregateRating?.toString() || "N/A",
        genre: movie.genres?.[0] || "",
        plot: movie.plot || "",
      })),
      hasMore: (data.titles?.length || 0) === limit,
    };
  } catch (error) {
    console.error("Error fetching movies:", error);
    return { movies: [], hasMore: false };
  }
};

export const getMovieDetails = async (imdbId) => {
  try {
    const response = await fetch(`${API_BASE}/titles/${imdbId}`);
    if (!response.ok) throw new Error("Failed to fetch movie details");

    const movie = await response.json();

    return {
      imdb_id: movie.id,
      title: movie.primaryTitle,
      year: movie.startYear?.toString() || "N/A",
      poster: movie.primaryImage?.url || "",
      rating: movie.rating?.aggregateRating?.toString() || "N/A",
      genre: movie.genres?.join(", ") || "",
      plot: movie.plot || "No plot available",
      director: movie.directors?.map((d) => d.displayName).join(", ") || "N/A",
      actors:
        movie.cast
          ?.slice(0, 5)
          .map((c) => c.displayName)
          .join(", ") || "N/A",
      runtime: movie.runtimeSeconds
        ? `${Math.floor(movie.runtimeSeconds / 60)} min`
        : "N/A",
      type: movie.type || "N/A",
    };
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return null;
  }
};

export const searchMovies = async (query) => {
  try {
    // https://api.imdbapi.dev/search/titles?query=monster
    // console.log(query)
    const response = await fetch(
      `${API_BASE}/search/titles?query=${encodeURIComponent(query)}`
    );
    if (!response.ok) throw new Error("Failed to search movies");

    const data = await response.json();

    return {
      movies: (data.titles || []).map((movie) => ({
        imdb_id: movie.id,
        title: movie.primaryTitle,
        year: movie.startYear?.toString() || "N/A",
        poster: movie.primaryImage?.url || "",
        rating: movie.rating?.aggregateRating?.toString() || "N/A",
        genre: movie.genres?.[0] || "",
        plot: movie.plot || "",
      })),
      hasMore: false,
    };
  } catch (error) {
    console.error("Error searching movies:", error);
    return { movies: [], hasMore: false };
  }
};
