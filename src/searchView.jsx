import Hero from "./Hero";
import MovieCard from "./MovieCard";

//TMDB API KEY = 48d87abecaea88b04c3ae6d4c995d877


export default function searchView({ keyword, searchResult = [] }) {
	//sort the searchResult array by popularity in descending order
	const resultMovies = searchResult
		.sort((a, b) => b.popularity - a.popularity)
		.map((obj, i) => {
			return <MovieCard key={i} movie={obj} />;
		});
	const title = `You are searching for ${keyword}`;

	return (
		<div>
			<Hero text={title} isHome={false} />
			{resultMovies && (
				<div className='container'>
					<div className='row'>{resultMovies}</div>
				</div>
			)}
		</div>
	);
}
