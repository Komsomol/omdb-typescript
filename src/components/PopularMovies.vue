<script setup lang="ts">
/**
 * PopularMovies component displays a list of popular movies
 * with pagination support and loading states
 */
import { ref, computed, onMounted } from 'vue';
import { movieService } from '../services/api';
import type { Movie, MovieVideo } from '../types/index.js';
import LoadingSpinner from './ui/LoadingSpinner.vue';
import {
	formatDate,
	formatRating,
	truncateText,
	formatCount,
} from '../utils/formatters';

// Props
defineProps<{ msg: string }>();

// State
const movies = ref<Movie[]>([]);
const isLoading = ref<boolean>(false);
const error = ref<string | null>(null);
const currentPage = ref<number>(1);
const totalPages = ref<number>(0);
const selectedMovie = ref<number | null>(null);
const movieTrailers = ref<MovieVideo[]>([]);
const loadingTrailers = ref<boolean>(false);

// Using formatDate from utils/formatters.ts

/**
 * Check if movies array is empty
 */
const hasMovies = computed(() => movies.value.length > 0);

/**
 * Check if pagination is available
 */
const hasPagination = computed(() => totalPages.value > 1);

/**
 * Fetch popular movies from the API
 * @param page Page number
 */
const fetchMovies = async (page = 1): Promise<void> => {
	try {
		isLoading.value = true;
		error.value = null;

		const data = await movieService.getPopularMovies(page);

		movies.value = data.results;
		currentPage.value = data.page;
		totalPages.value = data.total_pages;
	} catch (err) {
		error.value = 'Failed to load movies. Please try again later.';
		console.error('Error fetching movies:', err);
	} finally {
		isLoading.value = false;
	}
};

/**
 * Fetch trailers for a movie
 * @param id Movie ID
 */
const fetchTrailers = async (id: number): Promise<void> => {
	try {
		if (selectedMovie.value === id) {
			// Close trailer section if clicking the same movie
			selectedMovie.value = null;
			movieTrailers.value = [];
			return;
		}

		loadingTrailers.value = true;
		selectedMovie.value = id;
		movieTrailers.value = [];

		const videos = await movieService.getMovieVideos(id);
		// Filter for YouTube trailers
		movieTrailers.value = videos.results
			.filter(
				(video: MovieVideo) =>
					video.site === 'YouTube' &&
					(video.type === 'Trailer' || video.type === 'Teaser')
			)
			.slice(0, 3); // Limit to 3 trailers
	} catch (err) {
		console.error(`Error fetching trailers for movie ${id}:`, err);
	} finally {
		loadingTrailers.value = false;
	}
};

/**
 * Navigate to the next page
 */
const nextPage = () => {
	if (currentPage.value < totalPages.value) {
		fetchMovies(currentPage.value + 1);
	}
};

/**
 * Navigate to the previous page
 */
const prevPage = () => {
	if (currentPage.value > 1) {
		fetchMovies(currentPage.value - 1);
	}
};

// Load movies when component is mounted
onMounted(() => {
	fetchMovies();
});
</script>

<template>
	<section class="popular-movies">
		<h1>{{ msg }}</h1>

		<div v-if="error" class="error-message">
			{{ error }}
			<button @click="fetchMovies(currentPage)" class="retry-button">
				Try Again
			</button>
		</div>

		<div v-else class="movies-container">
			<h2 class="section-title">Popular Movies</h2>

			<!-- Loading state -->
			<LoadingSpinner v-if="isLoading" size="large" />

			<!-- Empty state -->
			<p v-else-if="!hasMovies" class="empty-message">
				No movies found. Please try again later.
			</p>

			<!-- Movie list -->
			<div v-else class="movie-list">
				<ul>
					<li
						v-for="movie in movies"
						:key="movie.id"
						class="movie-item"
					>
						<!-- Movie Poster -->
						<div class="movie-poster" v-if="movie.poster_path">
							<img
								:src="`https://image.tmdb.org/t/p/w300${movie.poster_path}`"
								:alt="movie.title"
								loading="lazy"
								class="poster-image"
							/>
						</div>
						<div class="movie-poster no-poster" v-else>
							<div class="no-poster-placeholder">No Image</div>
						</div>

						<div class="movie-info">
							<h3 class="movie-title">{{ movie.title }}</h3>
							<p class="movie-date">
								{{ formatDate(movie.release_date) }}
							</p>
							<p class="movie-overview">
								{{ truncateText(movie.overview, 100) }}
							</p>
							<div class="movie-rating">
								<span class="rating-value"
									>⭐
									{{ formatRating(movie.vote_average) }}</span
								>
								<span class="rating-count"
									>({{
										formatCount(movie.vote_count)
									}}
									votes)</span
								>
							</div>

							<!-- Trailers button -->
							<button
								@click="fetchTrailers(movie.id)"
								class="trailer-button"
								:class="{ active: selectedMovie === movie.id }"
							>
								{{
									selectedMovie === movie.id
										? 'Hide Trailers'
										: 'Show Trailers'
								}}
							</button>

							<!-- Trailers section -->
							<div
								v-if="selectedMovie === movie.id"
								class="trailers-section"
							>
								<LoadingSpinner
									v-if="loadingTrailers"
									size="small"
								/>

								<div
									v-else-if="movieTrailers.length === 0"
									class="no-trailers"
								>
									No trailers available
								</div>

								<div
									v-else
									class="trailer-container"
									v-for="video in movieTrailers"
									:key="video.id"
								>
									<h4>{{ video.name }}</h4>
									<div class="video-responsive">
										<iframe
											:src="`https://www.youtube.com/embed/${video.key}`"
											frameborder="0"
											allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
											allowfullscreen
											title="Embedded youtube"
										></iframe>
									</div>
								</div>
							</div>
						</div>
					</li>
				</ul>

				<!-- Pagination controls -->
				<div v-if="hasPagination" class="pagination">
					<button
						@click="prevPage"
						:disabled="currentPage === 1"
						class="pagination-button"
					>
						Previous
					</button>

					<span class="page-info">
						Page {{ currentPage }} of {{ totalPages }}
					</span>

					<button
						@click="nextPage"
						:disabled="currentPage === totalPages"
						class="pagination-button"
					>
						Next
					</button>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
.popular-movies {
	max-width: 1200px;
	margin: 0 auto;
	padding: 1rem;
}

.section-title {
	font-size: 1.8rem;
	margin-bottom: 1.5rem;
	color: #1f2937;
	border-bottom: 2px solid #e5e7eb;
	padding-bottom: 0.5rem;
}

.movie-list {
	display: flex;
	flex-direction: column;
	gap: 1rem;
}

.movie-list ul {
	list-style: none;
	padding: 0;
	margin: 0;
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
	gap: 1.5rem;
}

.movie-item {
	border: 1px solid #e5e7eb;
	border-radius: 8px;
	overflow: hidden;
	transition: transform 0.2s ease, box-shadow 0.2s ease;
	background-color: #ffffff;
}

.movie-item:hover {
	transform: translateY(-4px);
	box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.movie-poster {
	height: 250px;
	overflow: hidden;
	position: relative;
	background-color: #f3f4f6;
}

.poster-image {
	width: 100%;
	height: 100%;
	object-fit: cover;
	transition: transform 0.3s ease;
}

.poster-image:hover {
	transform: scale(1.05);
}

.no-poster {
	display: flex;
	align-items: center;
	justify-content: center;
}

.no-poster-placeholder {
	color: #9ca3af;
	font-weight: 500;
}

.movie-info {
	padding: 1rem;
}

.movie-title {
	font-size: 1.25rem;
	margin: 0 0 0.5rem;
	color: #111827;
}

.movie-date {
	color: #6b7280;
	font-size: 0.875rem;
	margin-bottom: 0.75rem;
}

.movie-overview {
	color: #374151;
	font-size: 0.875rem;
	line-height: 1.5;
	margin-bottom: 1rem;
}

.movie-rating {
	display: flex;
	align-items: center;
	gap: 0.5rem;
	margin-bottom: 1rem;
}

.rating-value {
	font-weight: 600;
	color: #4f46e5;
}

.rating-count {
	color: #6b7280;
	font-size: 0.75rem;
}

.trailer-button {
	padding: 0.5rem 1rem;
	background-color: #4f46e5;
	color: white;
	border: none;
	border-radius: 4px;
	cursor: pointer;
	transition: background-color 0.2s;
	width: 100%;
	margin-top: 0.5rem;
}

.trailer-button:hover {
	background-color: #4338ca;
}

.trailer-button.active {
	background-color: #ef4444;
}

.trailer-button.active:hover {
	background-color: #dc2626;
}

.trailers-section {
	margin-top: 1rem;
	border-top: 1px solid #e5e7eb;
	padding-top: 1rem;
}

.no-trailers {
	text-align: center;
	color: #6b7280;
	padding: 1rem 0;
}

.trailer-container {
	margin-bottom: 1rem;
}

.trailer-container h4 {
	margin-bottom: 0.5rem;
	font-size: 1rem;
	color: #1f2937;
}

.video-responsive {
	overflow: hidden;
	padding-bottom: 56.25%; /* for 16:9 aspect ratio */
	position: relative;
	height: 0;
}

.video-responsive iframe {
	left: 0;
	top: 0;
	height: 100%;
	width: 100%;
	position: absolute;
}

.pagination {
	display: flex;
	justify-content: center;
	align-items: center;
	margin-top: 2rem;
	gap: 1rem;
}

.pagination-button {
	padding: 0.5rem 1rem;
	background-color: #4f46e5;
	color: white;
	border: none;
	border-radius: 4px;
	cursor: pointer;
	transition: background-color 0.2s;
}

.pagination-button:hover:not(:disabled) {
	background-color: #4338ca;
}

.pagination-button:disabled {
	background-color: #c7d2fe;
	cursor: not-allowed;
}

.page-info {
	color: #4b5563;
}

.error-message {
	color: #b91c1c;
	padding: 1rem;
	border: 1px solid #fecaca;
	background-color: #fee2e2;
	border-radius: 4px;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 1rem;
}

.retry-button {
	padding: 0.5rem 1rem;
	background-color: #b91c1c;
	color: white;
	border: none;
	border-radius: 4px;
	cursor: pointer;
}

.empty-message {
	text-align: center;
	color: #6b7280;
	padding: 2rem;
}
</style>
