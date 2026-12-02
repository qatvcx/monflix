function Filter({ title, rating, onTitleChange, onRatingChange, onReset }) {
  const isActive = title !== "" || rating !== "";

  return (
    <div className="filter">
      <label className="field">
        <span>Title</span>
        <input
          type="search"
          placeholder="Search by title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </label>

      <label className="field">
        <span>Minimum rating</span>
        <select value={rating} onChange={(e) => onRatingChange(e.target.value)}>
          <option value="">Any rating</option>
          {[5, 6, 7, 8, 9].map((n) => (
            <option key={n} value={n}>
              {n}+ stars
            </option>
          ))}
        </select>
      </label>

      <button
        className="btn btn-ghost"
        onClick={onReset}
        disabled={!isActive}
      >
        Clear filters
      </button>
    </div>
  );
}

export default Filter;