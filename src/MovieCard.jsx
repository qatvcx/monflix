import { useState } from "react";

function MovieCard({ movie, onEdit, onDelete }) {
  const [posterFailed, setPosterFailed] = useState(false);
  const showPoster = movie.posterURL && !posterFailed;

  return (
    <article className="card">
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
        <button className="btn btn-ghost" onClick={() => onEdit(movie)}>
          Edit
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(movie.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default MovieCard;