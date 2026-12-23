import { useNavigate, Link, useLocation } from "react-router-dom";

export default function Nav({ searchText, setsearchText, handleSearch, genres = [] }) {
	const history = useNavigate();
  const location = useLocation();
  const handleGenreSelect = (genreId) => {
    // Navigate to the genre section on the Home page
    const targetId = `genre-${genreId}`;
    
    if (location.pathname === "/") {
      // 1. If already on Home page, scroll directly
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      // 2. If on another page, navigate Home first, then scroll
      history("/");
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 300);
    }
  };
  
	const handleInputChange = (e) => {
		setsearchText(e.target.value);
	};
	const updateSearchSubmit = (e) => {
		e.preventDefault(); // prevent the default form submission behavior
		if (searchText) {
			handleSearch();
			history("/search");
		}
	};

	return (
		<div>
			<nav className='navbar navbar-expand-lg bg-body-tertiary nav'>
				<div className='container-fluid zi'>
          <Link className='navbar-brand text-white logo-3d-brand ms-3' to='/'>
            <img src={`${import.meta.env.BASE_URL }MVB_Logo.png`} alt="MVB Logo" className="img-fluid" style={{ height: "90px" }} />
					</Link>
					<button
						className='navbar-toggler'
						type='button'
						data-bs-toggle='collapse'
						data-bs-target='#navbarSupportedContent'
						aria-controls='navbarSupportedContent'
						aria-expanded='false'
						aria-label='Toggle navigation'>
						<span className='navbar-toggler-icon'></span>
					</button>
          <div className='collapse navbar-collapse ms-5' id='navbarSupportedContent'>
            
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {/* Home */}
              <li className="nav-item"> <Link className="nav-link active text-white fw-bold" aria-current="page" to="/"><span className="text-danger fw-bolder">H</span>ome</Link> </li>
              {/* About */}
              <li className="nav-item"> <Link className="nav-link active text-white " aria-current="page" to="/about">About</Link> </li>
              {/* Genres Dropdown */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle text-white"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Categories
                </a>

                {/* The actual dropdown menu containing your fetched genres */}
                <ul className="dropdown-menu dropdown-menu-dark shadow-lg" style={{ maxHeight: "300px", overflowY: "auto", backgroundColor: "rgba(0, 0, 0, 0.8)", scrollBehavior: "smooth", overflowX: "hidden" }}>
                  {genres && genres.length > 0 ? (
                    genres.map((genre) => (
                      <li key={genre.id}>
                        <button
                          className="dropdown-item cursor-pointer"
                          onClick={() => handleGenreSelect(genre.id)}
                        >
                          {genre.name}
                        </button>
                      </li>
                    ))
                  ) : (
                    <li>
                      <span className="dropdown-item text-muted">No genres available</span>
                    </li>
                  )}
                </ul>
              </li>
            </ul>
            {/* Search Form */}
						<form
							className='d-flex ms-auto'
							role='search'
							onSubmit={updateSearchSubmit}>
							<input
								className='form-control me-2'
								type='search'
								placeholder='Search...'
								aria-label='Search'
								value={searchText}
								onChange={handleInputChange}
							/>
							<button className='btn bar' type='submit'>
								Search
							</button>
						</form>
					</div>
				</div>
			</nav>
		</div>
	);
}
