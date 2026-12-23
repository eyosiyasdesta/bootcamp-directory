import { useEffect, useRef } from "react";

function SearchBar({ search, onSearchChange }) {
  const inputRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="search-wrap">
      <span className="search-icon">⌕</span>
      <input
        ref={inputRef}
        className="search-bar"
        type="text"
        placeholder="Search by name or course..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <kbd>/</kbd>
    </div>
  );
}

export default SearchBar;
