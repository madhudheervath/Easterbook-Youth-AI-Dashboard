import { useState } from 'react';
import type { HeatmapCell } from '../hooks/useData';

const COLOR_SCALE = ['#0a0a0a', '#1e1b4b', '#4338ca', '#f59e0b', '#ef4444'];

function getColor(val: number, max: number) {
  const t = Math.min(val / max, 1);
  const i = t * (COLOR_SCALE.length - 1);
  const lo = Math.floor(i);
  const hi = Math.min(lo + 1, COLOR_SCALE.length - 1);
  const f = i - lo;

  const parse = (hex: string) => [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
  const c1 = parse(COLOR_SCALE[lo]);
  const c2 = parse(COLOR_SCALE[hi]);
  const r = Math.round(c1[0] + f * (c2[0] - c1[0]));
  const g = Math.round(c1[1] + f * (c2[1] - c1[1]));
  const b = Math.round(c1[2] + f * (c2[2] - c1[2]));
  return `rgb(${r},${g},${b})`;
}

export default function HeatmapChart({ data }: { data: HeatmapCell[] }) {
  const [hoveredCell, setHoveredCell] = useState<string | null>(null);
  const days = [...new Set(data.map((d) => d.day))].sort((a, b) => a - b);
  const buckets = [...new Set(data.map((d) => d.bucketLabel))];
  const maxVal = Math.max(...data.map((d) => d.avgEyeDryness), 1);

  const cellW = 36;
  const cellH = 28;
  const labelW = 60;
  const labelH = 20;
  const W = labelW + days.length * cellW + 10;
  const H = labelH + buckets.length * cellH + 40;

  const lookup = new Map(data.map((d) => [`${d.day}-${d.bucketLabel}`, d]));

  return (
    <div className="card">
      <div className="chart-title">Eye Dryness by Session Duration x Day</div>
      <div className="chart-desc">Heatmap intensity: higher value = more eye dryness severity (0-10 scale)</div>
      <div style={{ overflowX: 'auto' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', minWidth: 500, height: 220 }}>
          {days.map((d, di) => (
            <text key={d} x={labelW + di * cellW + cellW / 2} y={14} textAnchor="middle" fill="rgba(148,163,184,0.5)" fontSize={8}>
              D{d}
            </text>
          ))}
          {buckets.map((b, bi) => (
            <text key={b} x={labelW - 4} y={labelH + bi * cellH + cellH / 2 + 3} textAnchor="end" fill="rgba(148,163,184,0.6)" fontSize={7.5}>
              {b}
            </text>
          ))}
          {days.map((d, di) =>
            buckets.map((b, bi) => {
              const cell = lookup.get(`${d}-${b}`);
              const val = cell?.avgEyeDryness ?? 0;
              const key = `${d}-${b}`;
              const isHovered = hoveredCell === key;
              return (
                <g
                  key={key}
                  onMouseEnter={() => setHoveredCell(key)}
                  onMouseLeave={() => setHoveredCell(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x={labelW + di * cellW + 1}
                    y={labelH + bi * cellH + 1}
                    width={cellW - 2}
                    height={cellH - 2}
                    rx={4}
                    fill={getColor(val, maxVal)}
                    stroke={isHovered ? 'rgba(255,255,255,0.3)' : 'transparent'}
                    strokeWidth={1}
                    style={{ transition: 'stroke 0.15s' }}
                  />
                  {val > 0 && (
                    <text
                      x={labelW + di * cellW + cellW / 2}
                      y={labelH + bi * cellH + cellH / 2 + 3}
                      textAnchor="middle"
                      fill={val > maxVal * 0.5 ? '#fff' : 'rgba(148,163,184,0.6)'}
                      fontSize={7}
                      fontWeight={600}
                    >
                      {val.toFixed(1)}
                    </text>
                  )}
                  {isHovered && val > 0 && (
                    <g>
                      <rect
                        x={labelW + di * cellW - 30}
                        y={labelH + bi * cellH - 22}
                        width={96}
                        height={18}
                        rx={4}
                        fill="rgba(0,0,0,0.9)"
                        stroke="rgba(255,255,255,0.1)"
                      />
                      <text
                        x={labelW + di * cellW + 18}
                        y={labelH + bi * cellH - 10}
                        textAnchor="middle"
                        fill="#e2e8f0"
                        fontSize={7}
                      >
                        Day {d} | {b} | {val.toFixed(1)}/10
                      </text>
                    </g>
                  )}
                </g>
              );
            })
          )}

          <text x={labelW - 4} y={H - 10} textAnchor="start" fill="rgba(148,163,184,0.3)" fontSize={7}>Session Duration</text>
          <text x={W / 2} y={H - 2} textAnchor="middle" fill="rgba(148,163,184,0.3)" fontSize={7}>Day</text>
        </svg>
      </div>
      <div className="chart-insight">Longer sessions consistently produce higher eye dryness scores, especially in the second week of observation.</div>
    </div>
  );
}
