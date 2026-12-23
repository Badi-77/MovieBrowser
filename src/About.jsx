// src/components/About.jsx
import { Link } from "react-router-dom";
import { Sparkles, Search, MonitorPlay, ArrowRight, Globe } from "lucide-react";

export default function About() {
  const features = [
    {
      title: "Curated Discovery",
      icon: <Sparkles size={20} className="text-danger flex-shrink-0" />,
      description:
        "Browse top-rated releases and jump directly into movie rows organized by genre with smooth navigation.",
    },
    {
      title: "Instant Search",
      icon: <Search size={20} className="text-danger flex-shrink-0" />,
      description:
        "Find any title in seconds with fast keyword search powered by The Movie Database API.",
    },
    {
      title: "Where to Watch",
      icon: <MonitorPlay size={20} className="text-danger flex-shrink-0" />,
      description:
        "See streaming, rental, and purchase availability in one place with direct links to watch.",
    },
  ];

  const techStack = ["React", "Vite", "Bootstrap 5", "React Router", "TMDb API"];

  return (
    <div
      className="text-white py-5"
      style={{ backgroundColor: "#141414", minHeight: "100vh" }}
    >
      <div className="container py-4">
        {/* Hero Header */}
        <div className="text-center mb-5 pb-4 border-bottom border-secondary border-opacity-25">
          <div className="logo-3d-brand d-inline-block mb-3 fs-1 mt-5">
		  <img src={`${import.meta.env.BASE_URL }MVB_Logo.png`} alt="MVB Logo" className="img-fluid" style={{ height: "120px" }} />
          </div>
          <h1 className="fw-bold mb-3">About MovieBrowser</h1>
          <p className="text-secondary fs-5 mx-auto" style={{ maxWidth: "650px" }}>
            A fast, dark-themed movie discovery app designed to make browsing
            genres, exploring details, and finding where to watch effortless.
          </p>
          <Link
            to="/"
            className="btn btn-danger px-4 py-2 mt-2 d-inline-flex align-items-center gap-2"
          >
            Start Exploring
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Features Grid */}
        <div className="row g-4 mb-5">
          {features.map((feature, index) => (
            <div key={index} className="col-md-4">
              <div
                className="h-100 p-4 rounded-3 border border-secondary border-opacity-25"
                style={{ backgroundColor: "#1c1c1c" }}
              >
                <div className="d-flex align-items-center gap-2 mb-2">
                  {feature.icon}
                  <h5 className="fw-bold text-white mb-0">{feature.title}</h5>
                </div>
                <p className="text-secondary mb-0">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Built With & Attribution Row */}
        <div className="row g-4 mb-5">
          {/* Tech Stack */}
          <div className="col-md-6">
            <div
              className="h-100 p-4 rounded-3 border border-secondary border-opacity-25"
              style={{ backgroundColor: "#1c1c1c" }}
            >
              <h5 className="fw-bold mb-3">Built With</h5>
              <div className="d-flex flex-wrap gap-2">
                {techStack.map((tech, index) => (
                  <span
                    key={index}
                    className="badge rounded-pill bg-dark border border-secondary border-opacity-50 px-3 py-2 fw-normal"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Data Attribution */}
          <div className="col-md-6">
            <div
              className="h-100 p-4 rounded-3 border border-secondary border-opacity-25"
              style={{ backgroundColor: "#1c1c1c" }}
            >
              <h5 className="fw-bold mb-3">Data & Attribution</h5>
              <p className="text-secondary small mb-0">
                This product uses the{" "}
                <a
                  href="https://www.themoviedb.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-danger text-decoration-none"
                >
                  TMDB API
                </a>{" "}
                , but is not endorsed or certified by TMDB. MovieBrowser is built strictly for
  browsing and discovery—it does not host, stream, or distribute any media
  files.{" "}
              </p>
            </div>
          </div>
        </div>

        {/* Developer Credit */}
        <div
          className="text-center p-4 rounded-3 border border-secondary border-opacity-25"
          style={{ backgroundColor: "#1c1c1c" }}
        >
          <p className="text-secondary mb-3">
            Designed & built by <strong className="text-white">Badis</strong>
          </p>
          <div className="d-flex justify-content-center gap-3">
            <a
              href="https://github.com/Badi-77"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-light d-inline-flex align-items-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
</svg>
              GitHub
            </a>
            <a
              href="https://badi-77.github.io/Portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-2"
            >
              <Globe size={16} />
              Portfolio
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}