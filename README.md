# MovieDB TypeScript Application

A modern Vue.js application built with TypeScript to browse popular movies using The Movie Database (TMDB) API. This project includes both a frontend Vue.js application and a backend Express server that acts as a proxy to the TMDB API.

![MovieDB Screenshot](https://via.placeholder.com/800x400?text=MovieDB+Screenshot)

## Features

-   Browse popular movies with pagination
-   Responsive design that works on mobile and desktop
-   Clean TypeScript implementation with strict typing
-   Backend Express server with proper error handling
-   Modern Vue 3 composition API with script setup
-   Loading states and error handling

## Tech Stack

-   **Frontend:**

    -   Vue.js 3 with Composition API
    -   TypeScript
    -   Vite as build tool
    -   Axios for API requests

-   **Backend:**
    -   Express.js
    -   Node.js
    -   TypeScript
    -   Axios for API requests to TMDB

## Prerequisites

-   Node.js (v16 or higher)
-   npm or yarn
-   TMDB API Key ([Get one here](https://www.themoviedb.org/documentation/api))

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/omdb-typescript.git
cd omdb-typescript
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory with your TMDB API key:

```
API_KEY=your_tmdb_api_key_here
```

## Running the Application

### Development

#### Option 1: Start both servers at once

```bash
npm run start
```

This will start both the backend server and frontend development server concurrently.

#### Option 2: Start servers separately

1. Start the backend server:

```bash
npm run server
```

2. In a different terminal, start the frontend development server:

```bash
npm run dev
```

3. Open your browser and navigate to:

```
http://localhost:5173/
```

### Production

1. Build the frontend application:

```bash
npm run build
```

2. Build the backend server:

```bash
npm run build-server
```

3. Start the server:

```bash
node dist-server/server/server.js
```

4. Serve the built frontend (you can use any static file server):

```bash
npm run preview
```

## API Routes

### Backend API (Express Server)

The backend server exposes the following endpoints:

1. **Get Popular Movies**

    - Route: `GET /movies`
    - Query Parameters:
        - `page` (optional): Page number (default: 1)
    - Response: List of popular movies with pagination info
    - Example: `curl http://localhost:3000/movies?page=1`

2. **Get Movie Details**

    - Route: `GET /movie/:id`
    - Parameters:
        - `id`: Movie ID
    - Response: Detailed information about a specific movie
    - Example: `curl http://localhost:3000/movie/123456`

3. **Get Movie Images**
    - Route: `GET /movie/image/:id`
    - Parameters:
        - `id`: Movie ID
    - Response: Collection of poster and backdrop images for the movie
    - Example: `curl http://localhost:3000/movie/image/123456`

### Frontend API Service

The frontend application communicates with the backend server using the API service in `src/services/api.ts`:

-   `movieService.getPopularMovies(page)`: Fetches popular movies with pagination
-   `movieService.getMovieDetails(id)`: Fetches details for a specific movie
-   `movieService.getMovieImages(id)`: Fetches images for a specific movie

## Project Structure

```
src/
├── App.vue                 # Main application component
├── main.ts                 # Application entry point
├── assets/                 # Static assets
├── components/             # Vue components
│   ├── PopularMovies.vue   # Popular movies component
│   └── ui/                 # UI components
│       └── LoadingSpinner.vue  # Loading spinner component
├── server/                 # Backend server code
│   ├── api.ts              # TMDB API client
│   └── server.ts           # Express server setup
├── services/               # Frontend services
│   └── api.ts              # API service for frontend
└── types/                  # TypeScript types
    └── index.ts            # Shared type definitions
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

-   [The Movie Database (TMDB)](https://www.themoviedb.org/) for providing the API
-   [Vue.js Team](https://vuejs.org/) for the amazing framework
-   [Express.js Team](https://expressjs.com/) for the server framework
