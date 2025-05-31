/**
 * Express server for TMDB API proxy
 * Provides endpoints to fetch movie data from TMDB API
 */

import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { tmdbApi } from './api.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware setup
app.use(
	cors({
		origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
		methods: ['GET', 'POST'],
		credentials: true,
	})
);
app.use(express.json());

// Custom error handler middleware
interface ApiError extends Error {
	status?: number;
}

const errorHandler = (
	err: ApiError,
	_req: Request,
	res: Response,
	_next: NextFunction
) => {
	const status = err.status || 500;
	const message = err.message || 'Internal Server Error';

	console.error(`Error ${status}: ${message}`);

	res.status(status).json({
		error: message,
		status_code: status,
	});
};

/**
 * Route handlers
 */

// Get popular movies with pagination
app.get('/movies', async (req: Request, res: Response, next: NextFunction) => {
	try {
		const page = parseInt(req.query.page as string) || 1;

		// Validate page parameter
		if (page < 1 || page > 1000) {
			const error: ApiError = new Error(
				'Page must be between 1 and 1000'
			);
			error.status = 400;
			throw error;
		}

		const response = await tmdbApi.getPopularMovies(page);
		res.json(response.data);
	} catch (error) {
		next(error);
	}
});

// Get movie images by ID - this needs to come BEFORE the general movie/:id route
app.get(
	'/movie/image/:id',
	async (req: Request, res: Response, next: NextFunction) => {
		try {
			const { id } = req.params;

			if (!id) {
				const error: ApiError = new Error('Movie ID is required');
				error.status = 400;
				throw error;
			}

			const response = await tmdbApi.getMovieImages(id);
			res.json(response.data);
		} catch (error) {
			next(error);
		}
	}
);

// Get movie videos (trailers) by ID
app.get(
	'/movie/:id/videos',
	async (req: Request, res: Response, next: NextFunction) => {
		try {
			const { id } = req.params;

			if (!id) {
				const error: ApiError = new Error('Movie ID is required');
				error.status = 400;
				throw error;
			}

			const response = await tmdbApi.getMovieVideos(id);
			res.json(response.data);
		} catch (error) {
			next(error);
		}
	}
);

// Get movie details by ID
app.get(
	'/movie/:id',
	async (req: Request, res: Response, next: NextFunction) => {
		try {
			const { id } = req.params;

			if (!id) {
				const error: ApiError = new Error('Movie ID is required');
				error.status = 400;
				throw error;
			}

			const response = await tmdbApi.getMovieDetails(id);
			res.json(response.data);
		} catch (error) {
			next(error);
		}
	}
);

// Register error handler
app.use(errorHandler);

// 404 handler for undefined routes
app.use((_req: Request, res: Response) => {
	res.status(404).json({ error: 'Not Found', status_code: 404 });
});

// Start server
app.listen(PORT, () => {
	console.log(`🚀 Server running on http://localhost:${PORT}`);
});
