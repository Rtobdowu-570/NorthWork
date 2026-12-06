import { Search, X } from "lucide-react";

function SearchBar({ value, onChange, onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(value.trim());
  };

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <div className="search__field">
        <Search className="icon" aria-hidden="true" />
        <input type="search" aria-label="Search jobs" value={value} onChange={(e) => onChange(e.target.value)} />
        {value && (
          <button className="search__clear" type="button" aria-label="Clear search" onClick={() => onChange('')}>
            <span><X className="icon" aria-hidden="true" /></span>
          </button>
        )}
      </div>
      <button className="btn btn--dark" type="submit">Search</button>
    </form>
  )
}

export default SearchBar;
