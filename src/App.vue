<script setup lang="ts">
/**
 * Main App component
 * Serves as the root component for the application
 */
import PopularMovies from './components/PopularMovies.vue';
</script>

<template>
	<div class="app-container">
		<header class="app-header">
			<div class="app-logo">🎬 MovieDB</div>
			<nav class="app-nav">
				<a href="#" class="nav-link active">Home</a>
				<a href="#" class="nav-link">Popular</a>
				<a href="#" class="nav-link">Top Rated</a>
				<a href="#" class="nav-link">Upcoming</a>
			</nav>
		</header>

		<main class="app-content">
			<PopularMovies msg="Popular Movies" />
		</main>

		<footer class="app-footer">
			<p>
				© {{ new Date().getFullYear() }} MovieDB App | Powered by TMDB
				API
			</p>
		</footer>
	</div>
</template>

<style>
/* Global CSS reset */
* {
	margin: 0;
	padding: 0;
	box-sizing: border-box;
}

body {
	font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
		Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
	color: #1f2937;
	background-color: #f9fafb;
	line-height: 1.6;
}
</style>

<style scoped>
.app-container {
	min-height: 100vh;
	display: flex;
	flex-direction: column;
}

.app-header {
	background-color: #1f2937;
	padding: 1rem 2rem;
	display: flex;
	justify-content: space-between;
	align-items: center;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.app-logo {
	color: white;
	font-size: 1.5rem;
	font-weight: bold;
}

.app-nav {
	display: flex;
	gap: 1.5rem;
}

.nav-link {
	color: #9ca3af;
	text-decoration: none;
	transition: color 0.2s;
	font-weight: 500;
}

.nav-link:hover,
.nav-link.active {
	color: white;
}

.app-content {
	flex-grow: 1;
	padding: 2rem 0;
}

.app-footer {
	background-color: #1f2937;
	color: #9ca3af;
	text-align: center;
	padding: 1.5rem;
	margin-top: auto;
	font-size: 0.875rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
	.app-header {
		flex-direction: column;
		gap: 1rem;
		padding: 1rem;
	}

	.app-nav {
		gap: 1rem;
	}
}
</style>
