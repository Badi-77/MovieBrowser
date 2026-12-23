import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

export default function MovieRow({ title, genreId }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    // Fetch movies for the specific genre
    fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&with_genres=${genreId}`)
      .then(res => res.json())
      .then(data => setMovies(data.results))
      .catch(error => console.error('Error fetching movies:', error));
  }, [genreId]);

  return (
    <div className="container my-4">
      <h2>{title}</h2>
      <div className="row">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
