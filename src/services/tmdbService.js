import axios from "axios";
import "dotenv/config";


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
