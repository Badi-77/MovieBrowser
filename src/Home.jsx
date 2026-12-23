import Hero from "./Hero";
import { useEffect, useState } from "react";
import MovieRow from "./MovieRow";

//using variable to store the component and then exporting it
const Home = ({genres=[]}) => {
  const [topMovie, setTopMovie] = useState(null);// State to store the top movie
  const [currentIndex, setCurrentIndex] = useState(0); // State to track the current index of the movie being displayed
  
  // Using useEffect to fetch the top-rated movies from TMDB API when the component mounts
  useEffect(() => {
    
    // fetching the top-rated movie from TMDB API using the provided API key and language parameter
    fetch(`https://api.themoviedb.org/3/movie/top_rated?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=en-US&page=1`)
      .then(res => res.json())
      .then(data => {
        if (data.results && data.results.length > 0) {
          setTopMovie(data.results.slice(0, 10));// Set the top 10 movies in the state
        }
      })
      .catch(error => console.error('Error fetching top movie:', error));
  }, []);

  // Using useEffect to change the current index of the top movie every 5 seconds
  useEffect(() => {
    if (!topMovie?.length) return;
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % topMovie.length); // Update the current index to show the next movie in a loop
    }, 5000); // Change movie every 5 seconds
    return () => clearInterval(timer); // Clean up the interval on component unmount
  }, [topMovie]);
  // Get the currently active movie based on the current index
  const activeMovie = topMovie && topMovie[currentIndex];
  
  //adding backdrop image to the hero component using the backdrop_path property of the top movie
  const backdropUrl = activeMovie?.backdrop_path ? `https://image.tmdb.org/t/p/original${activeMovie.backdrop_path}` : null;
  return (
    <div>
      {activeMovie && (
          <Hero text={activeMovie?.original_title || 'Loading...'} backdrop={backdropUrl} overview={activeMovie?.overview || 'Loading...'} movieId={activeMovie?.id || null} isHome={true} totalSlides = {topMovie.length} currentIndex = {currentIndex} setCurrentIndex = {setCurrentIndex}/>
      )}
      {genres.map((genre) => (
        <div key={genre.id} id={`genre-${genre.id}`} className="my-4 px-4">
          <MovieRow key={genre.id} title={genre.name} genreId={genre.id}/>
        </div>
      ))}
    </div>
  )
}

export default Home;
