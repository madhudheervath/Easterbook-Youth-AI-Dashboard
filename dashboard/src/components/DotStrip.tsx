import { useState, useRef, useMemo } from 'react';
import type { DotRecord } from '../hooks/useData';
import SvgTooltip from './SvgTooltip';
import { useHighlight } from '../hooks/useHighlight';

const COLORS: Record<string, string> = {
  underreliance: '#22c55e',
  appropriate: '#f59e0b',
  overreliance: '#ef4444',
};

const LABELS: Record<string, string> = {
  underreliance: 'Under-reliance',
  appropriate: 'Appropriate',
  overreliance: 'Over-reliance',
};

const BAND_ORDER = ['underreliance', 'appropriate', 'overreliance'];

function seededJitter(index: number): number {
  const x = Math.sin(index * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export default function DotStrip({ data }: { data: DotRecord[] }) {
  const { reliance: globalReliance, setReliance } = useHighlight();
  const [localHover, setLocalHover] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; lines: string[] } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const maxP = Math.max(...data.map((d) => d.prompts), 1);
  const W = 400;
  const H = 130;
  const pad = 16;

  const highlighted = globalReliance || localHover;

  const counts = useMemo(() =>
    BAND_ORDER.reduce((acc, k) => {
      acc[k] = data.filter((d) => d.reliance === k).length;
      return acc;
    }, {} as Record<string, number>),
  [data]);

  return (
    <div className="card" style={{ position: 'relative' }}>
      <div className="chart-title">Prompt Distribution by Reliance</div>
      <div className="chart-desc">All {data.length.toLocaleString()} student-day observations</div>
      <div className="chart-legend">
        {BAND_ORDER.map((k) => (
          <span
            key={k}
            className="legend-item"
            style={{ cursor: 'pointer', opacity: highlighted && highlighted !== k ? 0.3 : 1, transition: 'opacity 0.2s' }}
            onClick={() => setReliance(k)}
            onMouseEnter={() => { setLocalHover(k); setTooltip(null); }}
            onMouseLeave={() => setLocalHover(null)}
          >
            <span className="legend-dot" style={{ background: COLORS[k] }} />{LABELS[k]} ({counts[k] || 0})
          </span>
        ))}
        {highlighted && <span className="legend-item" style={{ color: '#6366f1', cursor: 'pointer', fontSize: '0.6rem' }} onClick={() => { setReliance(null); setLocalHover(null); }}>Clear</span>}
      </div>
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 180 }} preserveAspectRatio="xMidYMid meet">
        {data.map((d, i) => {
          const x = pad + ((d.prompts / maxP) * (W - pad * 2));
          const bandIdx = BAND_ORDER.indexOf(d.reliance);
          const band = bandIdx >= 0 ? bandIdx : 1;
          const y = 14 + band * 34 + (seededJitter(i) * 22);
          const dimmed = highlighted && highlighted !== d.reliance;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={1.5}
              fill={COLORS[d.reliance] || '#475569'}
              opacity={dimmed ? 0.05 : 0.5}
              style={{ transition: 'opacity 0.2s', cursor: 'pointer' }}
              onMouseEnter={() => setTooltip({
                x, y,
                lines: [
                  `${d.prompts} prompts/day`,
                  `Reliance: ${LABELS[d.reliance] || d.reliance}`,
                  `Age: ${d.ageGroup}`,
                ],
              })}
              onMouseLeave={() => setTooltip(null)}
            />
          );
        })}
        {BAND_ORDER.map((key, i) => (
          <text key={key} x={3} y={18 + i * 34} fill="rgba(148,163,184,0.6)" fontSize={6} fontWeight={600}>{LABELS[key]}</text>
        ))}
        <line x1={pad} y1={H - 12} x2={W - pad} y2={H - 12} stroke="rgba(255,255,255,0.06)" strokeWidth={0.5} />
        <text x={pad} y={H - 4} textAnchor="start" fill="rgba(148,163,184,0.4)" fontSize={5}>0</text>
        <text x={W - pad} y={H - 4} textAnchor="end" fill="rgba(148,163,184,0.4)" fontSize={5}>{maxP}</text>
        <text x={W / 2} y={H - 1} textAnchor="middle" fill="rgba(148,163,184,0.35)" fontSize={5}>Daily AI Prompts</text>
      </svg>
      <SvgTooltip
        visible={!!tooltip}
        x={tooltip?.x ?? 0}
        y={tooltip?.y ?? 0}
        lines={tooltip?.lines ?? []}
        svgRef={svgRef}
      />
      <div className="chart-insight">Over-reliance students cluster toward higher prompt counts, confirming dependency pattern.</div>
    </div>
  );
}
