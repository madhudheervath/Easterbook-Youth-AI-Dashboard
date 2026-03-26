import { useState, useRef } from 'react';
import type { SlopePoint } from '../hooks/useData';
import SvgTooltip from './SvgTooltip';

const COLORS = ['#22c55e', '#f59e0b', '#ef4444'];

export default function SlopeChart({ data }: { data: SlopePoint[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; lines: string[] } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  if (data.length < 2) return null;

  const W = 280;
  const H = 200;
  const padX = 60;
  const padY = 30;
  const usableW = W - padX * 2;
  const usableH = H - padY * 2;

  const maxY = Math.max(...data.map((d) => d.verificationRate));
  const minY = Math.min(...data.map((d) => d.verificationRate)) - 5;

  const x = (i: number) => padX + (i / (data.length - 1)) * usableW;
  const y = (val: number) => padY + ((maxY - val) / (maxY - minY)) * usableH;

  return (
    <div className="card" style={{ position: 'relative' }}>
      <div className="chart-title">Verification Drop by Task Complexity</div>
      <div className="chart-desc">How verification rate (%) falls as task difficulty rises</div>
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 200 }}>
        <line x1={padX} y1={padY} x2={padX} y2={padY + usableH} stroke="rgba(255,255,255,0.06)" strokeWidth={0.5} />

        {data.map((d, i) => {
          if (i === data.length - 1) return null;
          return (
            <line
              key={i}
              x1={x(i)}
              y1={y(d.verificationRate)}
              x2={x(i + 1)}
              y2={y(data[i + 1].verificationRate)}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth={2}
            />
          );
        })}
        {data.map((d, i) => {
          const isHovered = hoveredIdx === i;
          const drop = i > 0 ? data[i - 1].verificationRate - d.verificationRate : 0;
          return (
            <g
              key={i}
              onMouseEnter={() => {
                setHoveredIdx(i);
                setTooltip({
                  x: x(i), y: y(d.verificationRate),
                  lines: [
                    `${d.label} Complexity`,
                    `Verification: ${d.verificationRate}%`,
                    ...(i > 0 ? [`Drop: -${drop.toFixed(1)}pp from ${data[i - 1].label}`] : []),
                  ],
                });
              }}
              onMouseLeave={() => { setHoveredIdx(null); setTooltip(null); }}
              style={{ cursor: 'pointer' }}
            >
              <circle
                cx={x(i)}
                cy={y(d.verificationRate)}
                r={isHovered ? 10 : 8}
                fill={COLORS[i] || '#6366f1'}
                style={{ transition: 'r 0.2s', filter: isHovered ? `drop-shadow(0 0 6px ${COLORS[i]})` : 'none' }}
              />
              <text x={x(i)} y={y(d.verificationRate) - 16} textAnchor="middle" fill="#e2e8f0" fontSize={13} fontWeight={700}>
                {d.verificationRate}%
              </text>
              <text x={x(i)} y={H - 6} textAnchor="middle" fill="rgba(148,163,184,0.6)" fontSize={10}>
                {d.label}
              </text>
            </g>
          );
        })}

        <text x={padX - 4} y={padY + usableH / 2} textAnchor="end" fill="rgba(148,163,184,0.3)" fontSize={7} transform={`rotate(-90, ${padX - 4}, ${padY + usableH / 2})`}>
          Verification Rate (%)
        </text>
      </svg>
      <SvgTooltip
        visible={!!tooltip}
        x={tooltip?.x ?? 0}
        y={tooltip?.y ?? 0}
        lines={tooltip?.lines ?? []}
        svgRef={svgRef}
      />
      <div className="chart-insight">Verification drops {data[0].verificationRate - data[data.length - 1].verificationRate} percentage points from simple to complex tasks — students skip fact-checking when it matters most.</div>
    </div>
  );
}
