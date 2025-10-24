import { getMovieById } from '../services/tmdbService.js';

const resolvers = {
  Query: {
    hello: () => 'Hola desde mi servidor GraphQL',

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
  },
};

export default resolvers;