import { useState } from 'react';
import type { Filters, AgeFilter, MetricFocus } from '../hooks/useData';

const AGE_OPTIONS: { value: AgeFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: '13-14', label: '13-14' },
  { value: '15-17', label: '15-17' },
];

const RELIANCE_OPTIONS = [
  { value: 'overreliance', label: 'Over' },
  { value: 'appropriate', label: 'Appropriate' },
  { value: 'underreliance', label: 'Under' },
];

const METRIC_OPTIONS: { value: MetricFocus; label: string }[] = [
  { value: 'all', label: 'All Sections' },
  { value: 'cognitive', label: 'Cognitive' },
  { value: 'physical', label: 'Physical' },
  { value: 'social', label: 'Social' },
];

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
}

export default function FilterPanel({ filters, onChange }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const set = (partial: Partial<Filters>) => onChange({ ...filters, ...partial });

  const toggleReliance = (val: string) => {
    const next = new Set(filters.reliance);
    if (next.has(val)) {
      next.delete(val);
    } else {
      next.add(val);
    }
    if (next.size === 0) {
      set({ reliance: new Set(['overreliance', 'appropriate', 'underreliance']) });
    } else {
      set({ reliance: next });
    }
  };

  const allRelianceSelected = filters.reliance.size === 3;

  const selectAllReliance = () => {
    set({ reliance: new Set(['overreliance', 'appropriate', 'underreliance']) });
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <button
        onClick={() => setCollapsed(!collapsed)}
        style={{
          background: 'none',
          border: 'none',
          color: 'rgba(148,163,184,0.6)',
          fontSize: '0.7rem',
          fontWeight: 600,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 0',
          marginBottom: collapsed ? 0 : 4,
          letterSpacing: '0.06em',
          textTransform: 'uppercase' as const,
        }}
      >
        <span style={{
          display: 'inline-block',
          transform: collapsed ? 'rotate(-90deg)' : 'rotate(0deg)',
          transition: 'transform 0.2s',
          fontSize: '0.6rem',
        }}>&#9660;</span>
        Filters
      </button>

      <div style={{
        maxHeight: collapsed ? 0 : 200,
        overflow: 'hidden',
        transition: 'max-height 0.3s ease, opacity 0.3s ease',
        opacity: collapsed ? 0 : 1,
      }}>
        <div className="filter-panel">
          <div className="filter-section">
            <span className="filter-label">Age</span>
            {AGE_OPTIONS.map((o) => (
              <button
                key={o.value}
                className={`filter-btn ${filters.age === o.value ? 'active' : ''}`}
                onClick={() => set({ age: o.value })}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="filter-divider" />

          <div className="filter-section">
            <span className="filter-label">Reliance</span>
            <button
              className={`filter-btn ${allRelianceSelected ? 'active' : ''}`}
              onClick={selectAllReliance}
            >
              All
            </button>
            {RELIANCE_OPTIONS.map((o) => (
              <button
                key={o.value}
                className={`filter-btn ${filters.reliance.has(o.value) && !allRelianceSelected ? 'active' : ''}`}
                onClick={() => toggleReliance(o.value)}
                style={{ opacity: allRelianceSelected ? 0.6 : 1 }}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="filter-divider" />

          <div className="filter-section">
            <span className="filter-label">Days</span>
            <div className="range-control">
              <input
                type="range"
                className="range-slider"
                min={1}
                max={15}
                value={filters.dayRange[0]}
                onChange={(e) => {
                  const v = +e.target.value;
                  set({ dayRange: [Math.min(v, filters.dayRange[1]), filters.dayRange[1]] });
                }}
              />
              <input
                type="range"
                className="range-slider"
                min={1}
                max={15}
                value={filters.dayRange[1]}
                onChange={(e) => {
                  const v = +e.target.value;
                  set({ dayRange: [filters.dayRange[0], Math.max(v, filters.dayRange[0])] });
                }}
              />
              <span className="range-value">D{filters.dayRange[0]}-D{filters.dayRange[1]}</span>
            </div>
          </div>

          <div className="filter-divider" />

          <div className="filter-section">
            <span className="filter-label">Focus</span>
            {METRIC_OPTIONS.map((o) => (
              <button
                key={o.value}
                className={`filter-btn ${filters.metric === o.value ? 'active' : ''}`}
                onClick={() => set({ metric: o.value })}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
