/** @format */

import { Link } from "react-router-dom";

export default function Hero({
	text,
	backdrop,
	overview,
	movieId,
	isHome = false,
	totalSlides = 0,
	currentIndex = 0,
	setCurrentIndex,
}) {
		backdrop ? { backgroundImage: `url(${backdrop})` } : {};
	return (
		<div
			className='bg-dark text-white p-3 hero-container position-relative overflow-hidden'
			style={{
				minHeight: isHome ? "100vh" : "10vh",
				display: "flex",
				alignItems: "center",
			}}>
			{backdrop && (
				<div
					className='hero-backdrop position-absolute top-0 start-0 w-100 h-100'
					style={{
						backgroundImage: `url(${backdrop})`,
						backgroundSize: "cover",
						backgroundPosition: "center center",
						opacity: "0.4",
						zIndex: "-1",
					}}
				/>
			)}
			<div
				className={`hero-content position-relative ${isHome ? "" : "pt-5 mt-5"}`}
				style={{ zIndex: "2" }}>
				<h2 className='display-4 fw-bold mb-3' style={{transition: "all 1s ease-in-out"}}>{text}</h2>
				{overview && (
					<p className='lead col-md-8 col-lg-6 mb-4 d-none d-md-block' style={{ width: "50%", transition: "all 1s ease-in-out" }}>
						{overview}
					</p>
				)}
				{movieId && (
					<Link to={`/movie/${movieId}`} className='btn btn-primary'>
						Movie Details
					</Link>
				)}
			</div>
			{/*carousel Navigation dots (Home only)  */}
			{isHome && totalSlides > 1 && (
				<div
					className='position-absolute start-50 translate-middle-x d-flex gap-2'
					style={{ bottom: "80px", zIndex: "3" }}>
					{Array.from({ length: totalSlides }).map((_, index) => (
						<button
							key={index}
							onClick={() => setCurrentIndex(index)}
							className={`btn p-0 rounded-circle ${
								currentIndex === index ? "bg-white" : "bg-secondary"
							}`}
							style={{
								width: "12px",
								height: "12px",
								border: "none",
								opacity: currentIndex === index ? "1" : "0.5",
								transition: "all 0.3s ease",
							}}
							aria-label={`Slide ${index + 1}`}
						/>
					))}
				</div>
			)}
			{isHome && (
				<div className='custom-shape-divider-bottom-1789225627'>
					<svg
						data-name='Layer 1'
						xmlns='http://www.w3.org/2000/svg'
						viewBox='0 0 1200 120'
						preserveAspectRatio='none'>
						<path
							d='M598.97 114.72L0 0 0 120 1200 120 1200 0 598.97 114.72z'
							className='shape-fill'></path>
					</svg>
				</div>
			)}
		</div>
	);
}
