import { useState } from 'react';
import type { WaffleData } from '../hooks/useData';

export default function WaffleChart({ data }: { data: WaffleData }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const total = data.verified + data.unverified;
  const vPct = Math.round((data.verified / total) * 100);
  const cells = 100;
  const cols = 10;

  return (
    <div className="card">
      <div className="chart-title">Verification Waffle</div>
      <div className="chart-desc">Each cell = 1% of all AI outputs</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <svg viewBox="0 0 110 110" style={{ width: 160, height: 160, flexShrink: 0 }}>
          {Array.from({ length: cells }).map((_, i) => {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const filled = i < vPct;
            return (
              <rect
                key={i}
                x={col * 11}
                y={row * 11}
                width={9}
                height={9}
                rx={2}
                fill={filled ? '#22c55e' : '#ef4444'}
                opacity={hovered === null ? (filled ? 0.85 : 0.3) : (hovered === (filled ? 0 : 1) ? (filled ? 0.9 : 0.5) : 0.1)}
                style={{ transition: 'opacity 0.2s' }}
              />
            );
          })}
        </svg>
        <div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ef4444' }}>{100 - vPct}%</div>
          <div style={{ fontSize: '0.7rem', color: 'rgba(148,163,184,0.6)', lineHeight: 1.5 }}>of AI-generated content goes <strong style={{ color: '#e2e8f0' }}>unverified</strong> by students</div>
          <div style={{ marginTop: 10, display: 'flex', gap: 12 }}>
            <span
              className="legend-item"
              style={{ cursor: 'pointer', opacity: hovered === 1 ? 0.4 : 1, transition: 'opacity 0.2s' }}
              onMouseEnter={() => setHovered(0)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className="legend-dot" style={{ background: '#22c55e' }} />Verified ({vPct}%)
            </span>
            <span
              className="legend-item"
              style={{ cursor: 'pointer', opacity: hovered === 0 ? 0.4 : 1, transition: 'opacity 0.2s' }}
              onMouseEnter={() => setHovered(1)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className="legend-dot" style={{ background: '#ef4444' }} />Unverified ({100 - vPct}%)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
