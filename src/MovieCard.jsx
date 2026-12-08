import { useState } from "react";
import { useNavigate } from "react-router-dom";

function MovieCard({ movie, onEdit, onDelete }) {
  const [posterFailed, setPosterFailed] = useState(false);
  const navigate = useNavigate();
  const showPoster = movie.posterURL && !posterFailed;

  const goToDetails = () => navigate(`/movie/${movie.id}`);

  const handleKeyDown = (e) => {
    // Enter or Space on the focused card opens the details page
    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      goToDetails();
    }
  };

  return (
    <article
      className="card"
      onClick={goToDetails}
      onKeyDown={handleKeyDown}
      role="link"
      tabIndex={0}
      aria-label={`View details and trailer for ${movie.title}`}
      style={{ cursor: "pointer" }}
    >
      <div className="card-poster">
        {showPoster ? (
          <img
            src={movie.posterURL}
            alt={`Poster of ${movie.title}`}
            onError={() => setPosterFailed(true)}
          />
        ) : (
          <div className="card-poster-fallback" aria-hidden="true">
            {movie.title.charAt(0).toUpperCase()}
          </div>
        )}
        <span className="card-rating" title="Rating out of 10">
          ★ {Number(movie.rating).toFixed(1)}
        </span>
      </div>

      <div className="card-body">
        <h3>{movie.title}</h3>
        <p>{movie.description || "No description yet."}</p>
      </div>

      <div className="card-actions">
        <button
          className="btn btn-ghost"
          onClick={(e) => {
            e.stopPropagation(); // don't open details when editing
            onEdit(movie);
          }}
        >
          Edit
        </button>
        <button
          className="btn btn-danger"
          onClick={(e) => {
            e.stopPropagation(); // don't open details when deleting
            onDelete(movie.id);
          }}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default MovieCard;