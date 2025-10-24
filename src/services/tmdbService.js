import axios from "axios";
import "dotenv/config";
import { GENRE_MAP } from "../constants/genre.js";


const tmdbClient = axios.create({
  baseURL: process.env.TMDB_BASE_URL,
  params: {
    api_key: process.env.TMDB_API_KEY,
    language: "en-US",
  },
});

export async function getMovieById(id) {
  try {
    const response = await tmdbClient.get(`/movie/${id}`);
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error("Movie not found");
    }
    throw new Error("Failed to fetch movie");
  }
}

export async function getMovies(filter = {}, page = 1) {
  const params = { page };

  if (filter.genre) {
    params.with_genres = GENRE_MAP[filter.genre];
  }
  if (filter.minRating) {
    params.vote_average = filter.minRating;
  }
  if (filter.year) {
    params.primary_release_year = filter.year;
  }

  const response = await tmdbClient.get('/discover/movie', { params });
  return response.data.results;
}

export async function getTVShowById(id) {
  try {
    const response = await tmdbClient.get(`/tv/${id}`);
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error('TV Show not found');
    }
    throw new Error('Failed to fetch TV show');
  }
}

export async function searchMulti(query) {
  try {
    const response = await tmdbClient.get('/search/multi', {
      params: { query },
    });
    return response.data;
  } catch (error) {
    console.error('Error en searchMulti:', error.message);
    throw new Error('Failed to search');
  }
}