const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
];

function FilterBar({ activeFilter, counts, onFilterChange }) {
  return (
    <nav className="filter-bar" aria-label="Task filters">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          className={activeFilter === value ? 'active' : ''}
          type="button"
          aria-pressed={activeFilter === value}
          onClick={() => onFilterChange(value)}
        >
          {label}
          <span>{counts[value]}</span>
        </button>
      ))}
    </nav>
  );
}

export default FilterBar;
