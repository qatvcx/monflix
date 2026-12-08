import { useState, useEffect } from "react";


const EMPTY_FORM = { title: "", description: "", posterURL: "", trailerURL: "", rating: "" };

function MovieForm({ movieToEdit, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const isEditing = Boolean(movieToEdit);

  // Pre-fill the form when editing, reset it when adding
  useEffect(() => {
    if (movieToEdit) {
      setForm({
        title: movieToEdit.title,
        description: movieToEdit.description || "",
        posterURL: movieToEdit.posterURL,
        trailerURL: movieToEdit.trailerURL || "",
        rating: String(movieToEdit.rating),
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError("");
  }, [movieToEdit]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const rating = Number(form.rating);

    if (!form.title.trim()) {
      setError("Enter a title.");
      return;
    }
    if (form.rating === "" || Number.isNaN(rating) || rating < 0 || rating > 10) {
      setError("Enter a rating between 0 and 10.");
      return;
    }

    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      posterURL: form.posterURL.trim(),
      rating,
    });
  };

  return (
    <div className="overlay" onMouseDown={onCancel}>
      <form
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-title"
        onMouseDown={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        noValidate
      >
        <h2 id="form-title">{isEditing ? "Edit movie" : "Add a movie"}</h2>

        <label className="field">
          <span>Title</span>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            autoFocus
          />
        </label>

        <label className="field">
          <span>Description</span>
          <textarea
            name="description"
            rows="4"
            value={form.description}
            onChange={handleChange}
          />
        </label>

        <label className="field">
          <span>Poster URL</span>
          <input
            name="posterURL"
            type="url"
            placeholder="https://…"
            value={form.posterURL}
            onChange={handleChange}
          />
        </label>

        <label className="field">
          <span>Rating (0–10)</span>
          <input
          
            name="rating"
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={form.rating}
            onChange={handleChange}
          />
        </label>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {isEditing ? "Save changes" : "Add movie"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default MovieForm;