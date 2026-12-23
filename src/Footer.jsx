import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-light border-top border-secondary pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row gy-4">
          
          {/* Column 1: Brand & Description */}
          <div className="col-lg-4 col-md-6">
            <h5 className="text-danger fw-bold fs-4 mb-3">Mo<span className="text-white">V</span>ieBrowser</h5>
            <p className="text-secondary small">
              Discover popular, top-rated, and upcoming movies with real-time metadata powered by the TMDB API. Built for movie lovers.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 className="text-white fw-bold mb-3">Navigation</h6>
            <ul className="list-unstyled text-small">
              <li className="mb-2">
                <Link to="/" className="text-secondary text-decoration-none hover-white">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-secondary text-decoration-none hover-white">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: TMDB Attribution */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-bold mb-3">Data Source</h6>
            <p className="text-secondary small mb-2">
              This product uses the TMDB API but is not endorsed or certified by TMDB.
            </p>
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-secondary"
            >
              Visit TMDB
            </a>
          </div>

          {/* Column 4: Social / Copyright */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-bold mb-3">Connect</h6>
            <div className="d-flex gap-3 mb-3">
              <a href="https://github.com/Badi-77" className="text-secondary fs-5" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-github"></i>
              </a>

              <a href="https://www.linkedin.com/in/badis-hamzaoui-ccna-dev" className="text-secondary fs-5" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center small text-secondary">
          <p className="mb-0">&copy; {new Date().getFullYear()} MovieBrowser.Badis. All rights reserved.</p>
          <div className="d-flex gap-3 mt-2 mt-sm-0">
            <span className="hover-white cursor-pointer">Privacy Policy</span>
            <span className="hover-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}