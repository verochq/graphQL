import {
  addFavoriteMovie,
  getFavorites,
  removeFavoriteMovie,
} from "../data/favorites.js";
import {
  getMovieById,
  getTVShowById,
  getMovies,
  searchMulti,
} from "../services/tmdbService.js";

const resolvers = {
  Query: {
    hello: () => "Hola desde mi servidor GraphQL",

    movie: async (_, { id }) => {
      const tmdbData = await getMovieById(id);
      return {
        id: tmdbData.id.toString(),
        title: tmdbData.title,
        overview: tmdbData.overview,
        releaseDate: tmdbData.release_date,
        posterPath: tmdbData.poster_path,
      };
    },

    myFavorites: () => {
      return getFavorites();
    },

    movies: async (_, { filter, page = 1 }) => {
      const results = await getMovies(filter, page);
      return results.map((movie) => ({
        id: movie.id.toString(),
        title: movie.title,
        overview: movie.overview,
        releaseDate: movie.release_date,
        posterPath: movie.poster_path,
        genreIds: movie.genre_ids,
      }));
    },

    tvShow: async (_, { id }) => {
      const tmdbData = await getTVShowById(id);
      return {
        id: tmdbData.id.toString(),
        title: tmdbData.name,
        overview: tmdbData.overview,
        posterPath: tmdbData.poster_path,
        releaseDate: tmdbData.first_air_date,
        firstAirDate: tmdbData.first_air_date,
        lastAirDate: tmdbData.last_air_date,
      };
    },

    searchMedia: async (_, { query }) => {
      try {
        const data = await searchMulti(query);
        const results = data.results || [];

        return results
          .filter(
            (item) => item.media_type === "movie" || item.media_type === "tv"
          )
          .map((item) => {
            if (item.media_type === "movie") {
              const genreIds = Array.isArray(item.genre_ids)
                ? item.genre_ids.map((id) => parseInt(id) || 0)
                : [];

              return {
                id: item.id.toString(),
                title: item.title,
                overview: item.overview,
                posterPath: item.poster_path,
                releaseDate: item.release_date,
                genreIds: genreIds,
                __typename: "Movie",
              };
            }
            if (item.media_type === "tv") {
              return {
                id: item.id.toString(),
                title: item.name,
                overview: item.overview,
                posterPath: item.poster_path,
                releaseDate: item.first_air_date,
                firstAirDate: item.first_air_date,
                lastAirDate: item.last_air_date,
                __typename: "TVShow",
              };
            }
            return null;
          })
          .filter(Boolean);
      } catch (error) {
        console.error("Error in searchMedia:", error.message);
        return [];
      }
    },
  },

  Mutation: {
    addFavorite: (_, { input }) => {
      const { movieId, title } = input;
      return addFavoriteMovie(movieId, title);
    },

    removeFavorite: (_, { id }) => {
      return removeFavoriteMovie(id);
    },
  },
};

export default resolvers;
