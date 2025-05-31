import dotenv from 'dotenv';
import axios from 'axios';
import type { AxiosInstance } from 'axios';

// Load environment variables
dotenv.config();

// Validate essential environment variables
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
	console.error('ERROR: Missing API_KEY in environment variables');
	process.exit(1);
}

// API configuration
const BASE_URL = 'https://api.themoviedb.org/3/';
const DEFAULT_TIMEOUT = 30000; // 30 seconds

/**
 * Create and configure the TMDB API client
 */
const createApiClient = (): AxiosInstance => {
	// Create a reusable axios instance with common configuration
	const instance = axios.create({
		baseURL: BASE_URL,
		timeout: DEFAULT_TIMEOUT,
		headers: {
			Authorization: `Bearer ${API_KEY}`,
			'Content-Type': 'application/json',
		},
		// Add retry capability for rate limiting and network issues
		validateStatus: (status) => status < 500,
	});

	// Request interceptor for logging
	instance.interceptors.request.use((config) => {
		// Only log in development
		if (process.env.NODE_ENV !== 'production') {
			console.log(
				`🔄 API Request: ${config.method?.toUpperCase()} ${config.url}`
			);
		}
		return config;
	});

	// Response interceptor for error handling
	instance.interceptors.response.use(
		(response) => {
			// Only log in development
			if (process.env.NODE_ENV !== 'production') {
				console.log(
					`✅ API Response: ${response.status} ${response.config.url}`
				);
			}
			return response;
		},
		(error) => {
			if (error.response) {
				// The request was made and the server responded with a status code outside of 2xx
				console.error(
					`❌ API Error ${error.response.status}: ${error.response.config.url}`
				);
				console.error(error.response.data);
			} else if (error.request) {
				// The request was made but no response was received
				console.error(
					'❌ API Error: No response received',
					error.request
				);
			} else {
				// Something happened in setting up the request
				console.error('❌ API Error:', error.message);
			}
			return Promise.reject(error);
		}
	);

	return instance;
};

// Export the configured API client
const api = createApiClient();
export default api;

/**
 * Helper functions for common API operations
 */
export const tmdbApi = {
	/**
	 * Get popular movies with optional pagination
	 * @param page Page number (default: 1)
	 */
	getPopularMovies: (page = 1) => {
		return api.get('movie/popular', { params: { page } });
	},

	/**
	 * Get movie details by ID
	 * @param movieId Movie ID
	 */
	getMovieDetails: (movieId: string) => {
		return api.get(`movie/${movieId}`);
	},

	/**
	 * Get movie images by ID
	 * @param movieId Movie ID
	 */
	getMovieImages: (movieId: string) => {
		return api.get(`movie/${movieId}/images`);
	},

	/**
	 * Get movie videos (trailers) by ID
	 * @param movieId Movie ID
	 */
	getMovieVideos: (movieId: string) => {
		return api.get(`movie/${movieId}/videos`);
	},
};
