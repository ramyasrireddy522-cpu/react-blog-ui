// Controlled search input. Props: value, onChange(text)
function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <label htmlFor="search">Search posts</label>
      <input
        id="search"
        type="search"
        placeholder="Search by title or text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
