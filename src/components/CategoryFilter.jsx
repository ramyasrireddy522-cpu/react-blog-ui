// Props: categories (array of names), selected, onSelect(name)
function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="filters" role="group" aria-label="Filter by category">
      {categories.map((name) => (
        <button
          key={name}
          type="button"
          className={`filter-btn ${selected === name ? "active" : ""}`}
          aria-pressed={selected === name}
          onClick={() => onSelect(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
