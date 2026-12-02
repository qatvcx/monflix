import MovieCard from "./MovieCard";

function MovieList({ movies, totalCount, onEdit, onDelete }) {
  if (movies.length === 0) {
    return (
      <div className="empty">
        <h2>{totalCount === 0 ? "Your shelf is empty" : "No movies match"}</h2>
        <p>
          {totalCount === 0
            ? "Use “Add movie” to put your first title on the shelf."
            : "Try a different title or lower the minimum rating."}
        </p>
      </div>
    );
  }

  return (
    <section className="grid" aria-label="Movies">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}

export default MovieList;