function SearchBar({
  searchTerm,
  categoryFilter,
  categories,
  onSearchChange,
  onCategoryChange,
}) {
  return (
    <div className="search-bar">
      <label>
        <span>Search notes</span>
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search titles and content..."
        />
      </label>
      <label>
        <span>Filter category</span>
        <select
          value={categoryFilter}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export default SearchBar;
