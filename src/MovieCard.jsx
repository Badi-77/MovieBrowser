import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
    //handle the case when movie.poster_path is null or undefined
	const posterUrl = movie.poster_path
		? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
		: "https://placeholder.com/500x750/222/fff?text=No+Image+Available";
	const detailUrl = `/movie/${movie.id}`;
	return (
		<div className='col-lg-3 col-md-6 my-3 mx-auto '>
			<div className='card'>
				<img
					src={posterUrl}
					className='card-img-top'
					alt={movie.original_title}
					style={{ height: "100%" }}
				/>
				<div className='card-body dis'>
					<h5 className='card-title'>{movie.original_title}</h5>
                    <Link className='btn'  to={detailUrl}>
						Movie Details
					</Link>
				</div>
			</div>
		</div>
	);
};

export default MovieCard;
