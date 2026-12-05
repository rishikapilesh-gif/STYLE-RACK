export default function SareeFilters({ filters, activeFilter, onChange }) {
  return (
    <div className="hr-filters" role="tablist" aria-label="Filter sarees by region or craft">
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`hr-filter-pill${isActive ? " is-active" : ""}`}
            onClick={() => onChange(filter)}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
