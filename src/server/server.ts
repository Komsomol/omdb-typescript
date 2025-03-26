import express from 'express';
import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3/';

app.use(express.json());

app.get('movies', async (req, res) => {
	try {
		const response = await axios.get(
			`${BASE_URL}movie/popular?api_key=${API_KEY}`
		);
		res.json(response.data);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

app.get('movies/:id', async (req, res) => {
	try {
		const response = await axios.get(
			`${BASE_URL}movie/${req.params.id}?api_key=${API_KEY}`
		);
		res.json(response.data);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

app.get('movies/search/', async (req, res) => {
	try {
		const response = await axios.get(
			`${BASE_URL}movie/popular?api_key=${API_KEY}`
		);
		res.json(response.data);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

app.get(`movie/${id}/images`, async (req, res) => {
	try {
		const response = await axios.get(
			`${BASE_URL}movie/${req.params.id}/images?api_key=${API_KEY}`
		);
		res.json(response.data);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

app.get(`genre/${id}`, async (req, res) => {
	try {
		const response = await axios.get(
			`${BASE_URL}discover/movie?api_key=${API_KEY}&with_genres=${req.params.id}`
		);
		res.json(response.data);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});
