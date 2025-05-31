/**
 * API service for handling movie-related requests to the backend server
 */

import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';
import type {
	Movie,
	MoviesResponse,
	MovieImages,
	MovieVideosResponse,
} from '../types/index.js';

// Base API configuration
const API_URL = 'http://localhost:3000';

/**
 * Creates and configures the API client
 * @returns Configured axios instance
 */
const createApiClient = (): AxiosInstance => {
	const client = axios.create({
		baseURL: API_URL,
		headers: {
			'Content-Type': 'application/json',
		},
		timeout: 10000, // 10 seconds timeout
	});

	// Add response interceptor for error handling
	client.interceptors.response.use(
		(response) => response,
		(error) => {
			console.error('API Error:', error.message);
			return Promise.reject(error);
		}
	);

	return client;
};

// Create API client instance
const apiClient = createApiClient();

/**
 * Movie API service
 */
export const movieService = {
	/**
	 * Fetches popular movies
	 * @param page Page number for pagination
	 * @returns Promise with popular movies data
	 */
	getPopularMovies: async (page = 1): Promise<MoviesResponse> => {
		try {
			const response: AxiosResponse<MoviesResponse> = await apiClient.get(
				'/movies',
				{
					params: { page },
				}
			);
			return response.data;
		} catch (error) {
			console.error('Error fetching popular movies:', error);
			throw error;
		}
	},

	/**
	 * Fetches details for a specific movie
	 * @param id Movie ID
	 * @returns Promise with movie details
	 */
	getMovieDetails: async (id: number): Promise<Movie> => {
		try {
			const response: AxiosResponse<Movie> = await apiClient.get(
				`/movie/${id}`
			);
			return response.data;
		} catch (error) {
			console.error(`Error fetching movie with ID ${id}:`, error);
			throw error;
		}
	},

	/**
	 * Fetches images for a specific movie
	 * @param id Movie ID
	 * @returns Promise with movie images
	 */
	getMovieImages: async (id: number): Promise<MovieImages> => {
		try {
			const response: AxiosResponse<MovieImages> = await apiClient.get(
				`/movie/image/${id}`
			);
			return response.data;
		} catch (error) {
			console.error(
				`Error fetching images for movie with ID ${id}:`,
				error
			);
			throw error;
		}
	},

	/**
	 * Fetches videos (trailers) for a specific movie
	 * @param id Movie ID
	 * @returns Promise with movie videos
	 */
	getMovieVideos: async (id: number): Promise<MovieVideosResponse> => {
		try {
			const response: AxiosResponse<MovieVideosResponse> =
				await apiClient.get(`/movie/${id}/videos`);
			return response.data;
		} catch (error) {
			console.error(
				`Error fetching videos for movie with ID ${id}:`,
				error
			);
			throw error;
		}
	},
};

export default movieService;
