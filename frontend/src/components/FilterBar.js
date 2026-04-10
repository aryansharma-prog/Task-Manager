const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'incomplete', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function FilterBar({ current, onChange, counts }) {
  return (
    <div className="filter-bar">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          className={`filter-btn ${current === value ? 'active' : ''}`}
          onClick={() => onChange(value)}
        >
          {label}
          {counts[value] !== undefined && (
            <span className="filter-count">{counts[value]}</span>
          )}
        </button>
      ))}
    </div>
  );
}
