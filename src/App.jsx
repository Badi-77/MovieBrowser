/** @format */

import "./App.css";
import Nav from "./Nav.jsx";
import Home from "./Home.jsx";
import About from "./About.jsx";
import SearchView from "./searchView.jsx";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import MovieView from "./MovieView.jsx";
import NotFound from "./NotFound.jsx";
import Footer from "./Footer.jsx";

function App() {
	// main function of the app
	// using useState hook to manage the state of searchResult and searchText
	const [searchResult, setSearchResult] = useState([]);
	const [searchText, setsearchText] = useState("");
	const [genres, setGenres] = useState([]);
	const navigate = useNavigate();
	const location = useLocation();
	const hideNavbar = location.pathname === "/NotFound";
	const hideFooter = location.pathname === "/NotFound";

	const handleSearch = () => {
		if (searchText) {
			fetch(
				`https://api.themoviedb.org/3/search/movie?include_adult=false&language=en-US&page=1&query=${searchText}&api_key=${import.meta.env.VITE_TMDB_API_KEY}`,
			)
				.then((res) => res.json())
				.then((data) => {
					if (data.results && data.results.length > 0) {
						setSearchResult(data.results);
						navigate("/search");
					} else {
						navigate("/NotFound");
					}
				})
				.catch((err) => {
					console.log(err);
					navigate("/NotFound");
				});
		}
	};

	// using useEffect hook to fetch the genres from TMDB API when the component mounts
	useEffect(() => {
		fetch(
			`https://api.themoviedb.org/3/genre/movie/list?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=en-US`,
		)
			.then((res) => res.json())
			.then((data) => setGenres(data.genres))
			.catch((error) => console.error("Error fetching genres:", error));
	}, []);

	// using useEffect hook to handle the search input
	useEffect(() => {
		if (searchText === "" && location.pathname === "/search") {
			navigate("/");
		}
	}, [searchText, navigate, location]);

	return (
		<>
			{!hideNavbar && (
				<>
					<Nav
						searchText={searchText}
						setsearchText={setsearchText}
						handleSearch={handleSearch}
						genres={genres}
					/>
				</>
			)}
			<Routes>
				<Route path='/' element={<Home genres={genres} />} />
				<Route path='/about' element={<About />} />
				<Route
					path='/search'
					element={
						<SearchView keyword={searchText} searchResult={searchResult} />
					}
				/>
				<Route path='/movie/:id' element={<MovieView />} />
				<Route
					path='/search'
					element={
						<SearchView keyword={searchText} searchResult={searchResult} />
					}
				/>
				<Route path='/NotFound' element={<NotFound />} />
				<Route path='*' element={<NotFound />} />
			</Routes>

			{!hideFooter && (
				<>
					<Footer />
				</>
			)}
		</>
	);
}

export default App;
