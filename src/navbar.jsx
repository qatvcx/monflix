import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import Filter from "./Filter";

function Navbar({
  title,
  rating,
  onTitleChange,
  onRatingChange,
  onReset,
  onAddMovie,
}) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === "/";

  const handleAdd = () => {
    onAddMovie();
    // The form lives on the home page, so go there if we are elsewhere
    if (!isHome) navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span className="logo-mark">M</span>
        <span className="logo-text">MONFLIX</span>
      </Link>

      <div className="navbar-pill navbar-links">
        <NavLink to="/" end>
          Movies
        </NavLink>
        <span className="navbar-dot" aria-hidden="true">
          ·
        </span>
        <button type="button" className="navbar-add" onClick={handleAdd}>
          + Add movie
        </button>
      </div>

      {/* Filter + search only make sense on the home page */}
      <div className="navbar-right">
        {isHome && (
          <Filter
            title={title}
            rating={rating}
            onTitleChange={onTitleChange}
            onRatingChange={onRatingChange}
            onReset={onReset}
          />
        )}
      </div>
    </nav>
  );
}

export default Navbar;