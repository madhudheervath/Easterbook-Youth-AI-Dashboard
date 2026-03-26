import { useState, useRef } from 'react';
import type { DumbbellRow } from '../hooks/useData';
import SvgTooltip from './SvgTooltip';

export default function DumbbellChart({ data }: { data: DumbbellRow[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; lines: string[] } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const maxVal = Math.max(...data.flatMap((d) => [d.short, d.long]), 10);

  const W = 340;
  const H = data.length * 60 + 30;
  const padL = 80;
  const padR = 20;
  const barW = W - padL - padR;

  return (
    <div className="card" style={{ position: 'relative' }}>
      <div className="chart-title">Short vs. Long Session Impact</div>
      <div className="chart-desc">Health metric scores: short (&lt;3hr) vs. long (&gt;3hr) sessions</div>
      <div className="chart-legend">
        <span className="legend-item"><span className="legend-dot" style={{ background: '#22c55e' }} />Short session (&lt;1hr)</span>
        <span className="legend-item"><span className="legend-dot" style={{ background: '#ef4444' }} />Long session (&gt;3hr)</span>
      </div>
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: Math.max(data.length * 60, 120) }}>
        {data.map((d, i) => {
          const y = 16 + i * 60;
          const x1 = padL + (d.short / maxVal) * barW;
          const x2 = padL + (d.long / maxVal) * barW;
          const isHovered = hoveredIdx === i;
          const increase = d.long - d.short;
          const multiplier = d.short > 0 ? (d.long / d.short).toFixed(1) : '-';
          return (
            <g
              key={d.metric}
              onMouseEnter={() => {
                setHoveredIdx(i);
                setTooltip({
                  x: (x1 + x2) / 2, y: y + 14,
                  lines: [
                    d.metric,
                    `Short session: ${d.short.toFixed(1)}`,
                    `Long session: ${d.long.toFixed(1)}`,
                    `Increase: +${increase.toFixed(1)} (${multiplier}x)`,
                  ],
                });
              }}
              onMouseLeave={() => { setHoveredIdx(null); setTooltip(null); }}
              style={{ cursor: 'pointer' }}
            >
              <text x={padL - 8} y={y + 14} textAnchor="end" fill="rgba(148,163,184,0.6)" fontSize={10} fontWeight={600}>
                {d.metric}
              </text>
              <line x1={padL} y1={y + 14} x2={padL + barW} y2={y + 14} stroke="rgba(255,255,255,0.04)" strokeWidth={1} />
              <line
                x1={x1} y1={y + 14} x2={x2} y2={y + 14}
                stroke={isHovered ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)'}
                strokeWidth={3}
                strokeLinecap="round"
                style={{ transition: 'stroke 0.2s' }}
              />
              <circle cx={x1} cy={y + 14} r={isHovered ? 8 : 7} fill="#22c55e" style={{ transition: 'r 0.15s', filter: isHovered ? 'drop-shadow(0 0 4px #22c55e80)' : 'none' }} />
              <text x={x1} y={y + 17.5} textAnchor="middle" fill="#fff" fontSize={6.5} fontWeight={700}>{d.short.toFixed(1)}</text>
              <circle cx={x2} cy={y + 14} r={isHovered ? 8 : 7} fill="#ef4444" style={{ transition: 'r 0.15s', filter: isHovered ? 'drop-shadow(0 0 4px #ef444480)' : 'none' }} />
              <text x={x2} y={y + 17.5} textAnchor="middle" fill="#fff" fontSize={6.5} fontWeight={700}>{d.long.toFixed(1)}</text>
              <text x={padL + barW / 2} y={y + 34} textAnchor="middle" fill="rgba(148,163,184,0.4)" fontSize={7.5}>
                +{increase.toFixed(1)} increase ({multiplier}x)
              </text>
            </g>
          );
        })}

        <text x={padL} y={H - 4} textAnchor="start" fill="rgba(148,163,184,0.3)" fontSize={7}>0</text>
        <text x={padL + barW} y={H - 4} textAnchor="end" fill="rgba(148,163,184,0.3)" fontSize={7}>{maxVal.toFixed(0)}</text>
        <text x={padL + barW / 2} y={H - 4} textAnchor="middle" fill="rgba(148,163,184,0.25)" fontSize={7}>Score</text>
      </svg>
      <SvgTooltip
        visible={!!tooltip}
        x={tooltip?.x ?? 0}
        y={tooltip?.y ?? 0}
        lines={tooltip?.lines ?? []}
        svgRef={svgRef}
      />
      <div className="chart-insight">Long sessions amplify health symptoms by 3-5x compared to short sessions.</div>
    </div>
  );
}
