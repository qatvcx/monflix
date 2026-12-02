import { useState, useEffect, useCallback } from "react";
import Filter from "./Filter";
import MovieList from "./MovieList";
import MovieForm from "./MovieForm";
import "./App.css";

const STORAGE_KEY = "movies";

const SAMPLE_MOVIES = [
  {
    id: 1,
    title: "Inception",
    description:
      "A thief who steals secrets through dream-sharing technology is offered a chance to erase his past by planting an idea instead.",
    posterURL: "https://picsum.photos/seed/inception/400/600",
    rating: 8.8,
  },
  {
    id: 2,
    title: "Spirited Away",
    description:
      "A girl wanders into a world of spirits and must work in a bathhouse to free her parents and find her way home.",
    posterURL: "https://picsum.photos/seed/spirited/400/600",
    rating: 8.6,
  },
  {
    id: 3,
    title: "The Grand Budapest Hotel",
    description:
      "A legendary concierge and his young lobby boy get tangled in the theft of a priceless painting between the wars.",
    posterURL: "https://picsum.photos/seed/budapest/400/600",
    rating: 8.1,
  },
  {
    id: 4,
    title: "Paddington 2",
    description:
      "Paddington takes odd jobs to buy a pop-up book for his aunt, then lands in prison for a theft he did not commit.",
    posterURL: "https://picsum.photos/seed/paddington/400/600",
    rating: 7.8,
  },
];

function App() {
  const [movies, setMovies] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [movieToEdit, setMovieToEdit] = useState(null);

  // Load movies from localStorage when the app first starts
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      setMovies(stored ? JSON.parse(stored) : SAMPLE_MOVIES);
    } catch {
      setMovies(SAMPLE_MOVIES);
    }
    setLoaded(true);
  }, []);

  // Save movies to localStorage whenever the list changes
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
    } catch {
      // Storage may be full or blocked; the app keeps working in memory
    }
  }, [movies, loaded]);

  const openAddForm = () => {
    setMovieToEdit(null);
    setFormOpen(true);
  };

  const openEditForm = (movie) => {
    setMovieToEdit(movie);
    setFormOpen(true);
  };

  const closeForm = useCallback(() => {
    setFormOpen(false);
    setMovieToEdit(null);
  }, []);

  const handleSubmit = (data) => {
    if (movieToEdit) {
      setMovies((prev) =>
        prev.map((m) => (m.id === movieToEdit.id ? { ...m, ...data } : m))
      );
    } else {
      setMovies((prev) => [{ id: Date.now(), ...data }, ...prev]);
    }
    closeForm();
  };

  const handleDelete = (id) => {
    const movie = movies.find((m) => m.id === id);
    if (window.confirm(`Delete “${movie?.title}”?`)) {
      setMovies((prev) => prev.filter((m) => m.id !== id));
    }
  };

  const resetFilters = () => {
    setTitleFilter("");
    setRatingFilter("");
  };

  const visibleMovies = movies.filter((m) => {
    const matchesTitle = m.title
      .toLowerCase()
      .includes(titleFilter.trim().toLowerCase());
    const matchesRating =
      ratingFilter === "" || Number(m.rating) >= Number(ratingFilter);
    return matchesTitle && matchesRating;
  });

  return (
    <div className="app">
      <header className="topbar">
        <div>
          <h1>Now Showing</h1>
          <p className="count">
            {visibleMovies.length} of {movies.length} movies
          </p>
        </div>
        <button className="btn btn-primary" onClick={openAddForm}>
          Add movie
        </button>
      </header>

      <Filter
        title={titleFilter}
        rating={ratingFilter}
        onTitleChange={setTitleFilter}
        onRatingChange={setRatingFilter}
        onReset={resetFilters}
      />

      <MovieList
        movies={visibleMovies}
        totalCount={movies.length}
        onEdit={openEditForm}
        onDelete={handleDelete}
      />

      {formOpen && (
        <MovieForm
          movieToEdit={movieToEdit}
          onSubmit={handleSubmit}
          onCancel={closeForm}
        />
      )}
    </div>
  );
}

export default App;