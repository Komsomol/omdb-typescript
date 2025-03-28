import express from 'express';
import cors from 'cors';

import api from './api.ts';

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/movie/', async (req, res) => {
	try {
		console.log('Fetching popular movies', req.params); // Add this for debugging
		const response = await api.get('movie/popular');
		res.json(response.data);
	} catch (error) {
		res.status(500).json({
			error:
				error instanceof Error
					? error.message
					: 'An unknown error occurred',
		});
	}
});

app.get('/movie/:id', async (req, res) => {
	try {
		const { id } = req.params;
		console.log(`Fetching movie with ID: ${id}`); // Add this for debugging
		const response = await api.get(`movie/${id}`);
		res.json(response.data);
	} catch (error) {
		console.error('Error fetching movie:', error); // Add this for debugging
		res.status(500).json({
			error:
				error instanceof Error
					? error.message
					: 'An unknown error occurred',
		});
	}
});

app.get('/movie/image/:id', async (req, res) => {
	try {
		const { id } = req.params;
		console.log(`Fetching images for movie with ID: ${id}`); // Add this for debugging
		console.log('Fetching movie images', req.params); // Add this for debugging
		console.log('url is', `movie/${id}/images`); // Add this for debugging

		const response = await api.get(`movie/${id}/images`);
		console.log('response is', response.data); // Add this for debugging
		res.json(response.data);
	} catch (error) {
		console.error('Error fetching movie images:', error); // Add this for debugging
		res.status(500).json({
			error:
				error instanceof Error
					? error.message
					: 'An unknown error occurred',
		});
	}
});

app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});
