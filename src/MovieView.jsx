import Hero from "./Hero"
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"


export default function MovieView() {// main function of the MovieView component
    // using useParams hook to get the id parameter from the URL
    const {id} = useParams()
    const [movieDetails, setMovieDetails] = useState({})
    const [loading, setLoading] = useState(true)
    
    useEffect(() => {// using useEffect hook to fetch the movie details and update the state when the component mounts or when the id parameter changes automatically
        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}`)
            .then(res => res.json())
            .then(data => {
                setTimeout(() => {
                    setMovieDetails(data)
                    setLoading(false)
                }, 1000)
            })
            .catch(err => console.log(err))
    }, [id])
    
    function renderMovieDetails () {
        if (loading) {
            return <Hero text = 'Loading...' />
        }else if (!movieDetails) {
            return <Hero text = 'No Movie Found' />
        }
        if (movieDetails) { // check if movieDetails is not null or undefined
            const posterPath = `https://image.tmdb.org/t/p/w500/${movieDetails.poster_path}`
            const backdropUrl = `https://image.tmdb.org/t/p/w500/${movieDetails.backdrop_path}`
            return (
                <>
                    <Hero text={`Movie Details of ${movieDetails.title}`} backdrop={backdropUrl} />
                    <div className='container my-5'>
                        <div className='row'>
                            <div className='col-md-3 '> 
                                <img
                                    src={posterPath}
                                    alt={movieDetails.title}
                                    className="img-fluid shadow rounded"
                                />
                            </div>
                            <div className="col-md-9">
                                <h3>{movieDetails.title}</h3>
                                <p className="lead">{movieDetails.overview}</p> 
                                <p>
                                    Rating: <span>⭐</span> {movieDetails.vote_average} 
                                    <br />
                                    Vote_Count: {movieDetails.vote_count}  
                                </p>
                                <p>
                                    Release Date: {movieDetails.release_date}
                                    <br />
                                    Runtime: {movieDetails.runtime} minutes
                                </p>
                                <br />
                                <button className="btn btn-primary" onClick={() => window.history.back()}>Go Back</button>
            
                                <button className="btn btn-primary ms-3" onClick={() => window.location.href = '/'} >Go Home</button>
                                
                            </div>
                        </div>
                    </div>
                </>
            )
        }
    }
    
  return renderMovieDetails()
}
