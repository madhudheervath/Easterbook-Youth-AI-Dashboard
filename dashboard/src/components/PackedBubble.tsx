import { useMemo, useState, useRef } from 'react';
import type { BubbleItem } from '../hooks/useData';
import SvgTooltip from './SvgTooltip';

function seededRng(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

interface Placed {
  x: number;
  y: number;
  r: number;
  item: BubbleItem;
}

export default function PackedBubble({ data }: { data: BubbleItem[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; lines: string[] } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const W = 500;
  const H = 340;
  const CX = W / 2;
  const CY = H / 2;
  const minR = 30;
  const maxR = 55;

  const placed = useMemo(() => {
    const rng = seededRng(42);
    const result: Placed[] = [];
    const sorted = [...data].sort((a, b) => b.value - a.value);

    for (const item of sorted) {
      const r = minR + ((item.value / maxVal) * (maxR - minR));
      let bestX = CX;
      let bestY = CY;
      let bestDist = Infinity;

      for (let attempt = 0; attempt < 500; attempt++) {
        const angle = rng() * 2 * Math.PI;
        const dist = rng() * (Math.min(W, H) / 2 - r);
        const tx = CX + dist * Math.cos(angle);
        const ty = CY + dist * Math.sin(angle);

        let overlaps = false;
        for (const p of result) {
          const d = Math.sqrt((tx - p.x) ** 2 + (ty - p.y) ** 2);
          if (d < r + p.r + 8) { overlaps = true; break; }
        }

        if (!overlaps) {
          const d = Math.sqrt((tx - CX) ** 2 + (ty - CY) ** 2);
          if (d < bestDist) {
            bestDist = d;
            bestX = tx;
            bestY = ty;
          }
        }
      }
      result.push({ x: bestX, y: bestY, r, item });
    }
    return result;
  }, [data, maxVal]);

  return (
    <div className="card" style={{ position: 'relative' }}>
      <div className="chart-title">Social & Emotional Metrics</div>
      <div className="chart-desc">Bubble size reflects metric severity across all students</div>
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 300 }}>
        {placed.map((p, i) => {
          const isHovered = hoveredIdx === i;
          return (
            <g
              key={i}
              onMouseEnter={() => {
                setHoveredIdx(i);
                setTooltip({
                  x: p.x, y: p.y - p.r,
                  lines: [
                    p.item.label,
                    `Value: ${p.item.value.toFixed(1)} ${p.item.unit}`,
                    p.item.description,
                  ],
                });
              }}
              onMouseLeave={() => { setHoveredIdx(null); setTooltip(null); }}
              style={{ cursor: 'pointer' }}
            >
              <circle
                cx={p.x}
                cy={p.y}
                r={p.r}
                fill={p.item.color}
                opacity={hoveredIdx !== null && !isHovered ? 0.06 : 0.15}
                style={{ transition: 'opacity 0.2s' }}
              />
              <circle
                cx={p.x}
                cy={p.y}
                r={p.r}
                fill="none"
                stroke={p.item.color}
                strokeWidth={isHovered ? 2.5 : 1.5}
                opacity={hoveredIdx !== null && !isHovered ? 0.15 : 0.5}
                style={{ transition: 'opacity 0.2s, stroke-width 0.2s', filter: isHovered ? `drop-shadow(0 0 8px ${p.item.color}60)` : 'none' }}
              />
              <text x={p.x} y={p.y - 4} textAnchor="middle" fill="#e2e8f0" fontSize={9} fontWeight={700}>
                {p.item.label}
              </text>
              <text x={p.x} y={p.y + 10} textAnchor="middle" fill={p.item.color} fontSize={11} fontWeight={800}>
                {p.item.value.toFixed(1)}{p.item.unit}
              </text>
            </g>
          );
        })}
      </svg>
      <SvgTooltip
        visible={!!tooltip}
        x={tooltip?.x ?? 0}
        y={tooltip?.y ?? 0}
        lines={tooltip?.lines ?? []}
        svgRef={svgRef}
      />
    </div>
  );
}
