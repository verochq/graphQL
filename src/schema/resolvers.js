import {
  addFavoriteMovie,
  getFavorites,
  removeFavoriteMovie,
} from "../data/favorites.js";
import { getMovieById, getMovies } from "../services/tmdbService.js";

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
