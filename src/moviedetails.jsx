import { Link, useParams } from "react-router-dom";

function MovieDetails({ movies, loaded }) {
  const { id } = useParams();
  const movie = movies.find((m) => String(m.id) === id);

  // Wait for movies to load from storage before deciding the movie is missing
  if (!loaded) return null;

  if (!movie) {
    return (
      <section className="details">
        <Link to="/" className="btn btn-ghost back-link">
          ← Back to home
        </Link>
        <div className="empty">
          <h2>Movie not found</h2>
          <p>This movie doesn’t exist or was deleted.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="details">
      <Link to="/" className="btn btn-ghost back-link">
        ← Back to home
      </Link>

      <h1 className="details-title">{movie.title}</h1>
      <p className="count">★ {Number(movie.rating).toFixed(1)} / 10</p>

      <p className="details-description">
        {movie.description || "No description yet."}
      </p>

      <h2 className="details-subtitle">Trailer</h2>
      {movie.trailerURL ? (
        <div className="trailer">
          <iframe
            src={movie.trailerURL}
            title={`${movie.title} trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <p className="count">No trailer available for this movie.</p>
      )}
    </section>
  );
}

export default MovieDetails;
