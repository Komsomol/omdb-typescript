/**
 * Types for The Movie Database (TMDB) API responses
 */

/**
 * Movie interface representing a movie from TMDB API
 */
export interface Movie {
	id: number;
	title: string;
	release_date: string;
	overview: string;
	poster_path: string | null;
	vote_average: number;
	vote_count: number;
	popularity: number;
}

/**
 * Pagination response from TMDB API
 */
export interface PaginatedResponse<T> {
	page: number;
	results: T[];
	total_pages: number;
	total_results: number;
}

/**
 * Movie response type with pagination
 */
export type MoviesResponse = PaginatedResponse<Movie>;

/**
 * Movie images response from TMDB API
 */
export interface MovieImages {
	id: number;
	backdrops: ImageInfo[];
	posters: ImageInfo[];
}

/**
 * Image information
 */
export interface ImageInfo {
	file_path: string;
	width: number;
	height: number;
	aspect_ratio: number;
}

/**
 * Movie video (trailer) from TMDB API
 */
export interface MovieVideo {
	id: string;
	key: string;
	name: string;
	site: string;
	size: number;
	type: string;
	official: boolean;
	published_at: string;
}

/**
 * Movie videos response from TMDB API
 */
export interface MovieVideosResponse {
	id: number;
	results: MovieVideo[];
}

/**
 * API Error response
 */
export interface ApiError {
	error: string;
	status_code?: number;
}
