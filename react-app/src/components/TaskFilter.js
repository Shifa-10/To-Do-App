// TaskFilter.js — All / Pending / Completed filter buttons
const FILTERS = ["all", "pending", "completed"];

export default function TaskFilter({ current, onChange }) {
  return (
    <div className="filters">
      {FILTERS.map((f) => (
        <button
          key={f}
          className={`filter-btn${current === f ? " active" : ""}`}
          onClick={() => onChange(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );
}
