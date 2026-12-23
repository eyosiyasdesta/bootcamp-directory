function SearchBar({ search, onSearchChange }) {
  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Search by name or course..."
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  );
}

export default SearchBar;
