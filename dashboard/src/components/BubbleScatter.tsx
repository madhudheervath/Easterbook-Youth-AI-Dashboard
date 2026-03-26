import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import type { BubblePoint } from '../hooks/useData';
import { useHighlight } from '../hooks/useHighlight';

const AGE_COLORS: Record<string, string> = {
  '13-14': '#a855f7',
  '15-17': '#06b6d4',
};

const TOOLTIP_STYLE = {
  background: 'rgba(0,0,0,0.85)',
  backdropFilter: 'blur(16px)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 10,
  fontSize: 11,
  color: '#e2e8f0',
  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
};

export default function BubbleScatter({ data }: { data: BubblePoint[] }) {
  const { ageGroup: highlighted, setAgeGroup } = useHighlight();
  const ageGroups = Object.keys(AGE_COLORS);

  return (
    <div className="card">
      <div className="chart-title">Screen Time vs. Physical Symptoms</div>
      <div className="chart-desc">Bubble size = neck pain severity (0-10 scale)</div>
      <div className="chart-legend">
        {ageGroups.map((g) => (
          <span
            key={g}
            className="legend-item"
            style={{ cursor: 'pointer', opacity: highlighted && highlighted !== g ? 0.3 : 1, transition: 'opacity 0.2s' }}
            onClick={() => setAgeGroup(g)}
          >
            <span className="legend-dot" style={{ background: AGE_COLORS[g] }} />Age {g}
          </span>
        ))}
        {highlighted && <span className="legend-item" style={{ color: '#6366f1', cursor: 'pointer', fontSize: '0.6rem' }} onClick={() => setAgeGroup(null)}>Clear</span>}
      </div>
      <div style={{ width: '100%', height: 300, minWidth: 0 }}>
        <ResponsiveContainer width="100%" height="100%" minWidth={100} minHeight={100}>
          <ScatterChart margin={{ top: 10, right: 16, bottom: 28, left: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="screenTime"
              type="number"
              name="Screen Time"
              tick={{ fill: 'rgba(148,163,184,0.5)', fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
              label={{ value: 'Screen Time (hrs)', position: 'bottom', offset: 10, fill: 'rgba(148,163,184,0.4)', fontSize: 10 }}
            />
            <YAxis
              dataKey="eyeDryness"
              type="number"
              name="Eye Dryness"
              tick={{ fill: 'rgba(148,163,184,0.5)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Eye Dryness (0-10)', angle: -90, position: 'insideLeft', fill: 'rgba(148,163,184,0.4)', fontSize: 10, offset: 10 }}
            />
            <ZAxis dataKey="neckPain" range={[20, 180]} name="Neck Pain" />
            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={(v: unknown, name: unknown) => [Number(v).toFixed(1), String(name)]}
            />
            <ReferenceLine
              x={6}
              stroke="rgba(245,158,11,0.4)"
              strokeDasharray="6 3"
              strokeWidth={1}
              label={{ value: '6hr threshold', position: 'top', fill: 'rgba(245,158,11,0.6)', fontSize: 8 }}
            />
            <ReferenceLine
              y={5}
              stroke="rgba(239,68,68,0.4)"
              strokeDasharray="6 3"
              strokeWidth={1}
              label={{ value: 'Concern level', position: 'right', fill: 'rgba(239,68,68,0.6)', fontSize: 8 }}
            />
            {ageGroups.map((g) => (
              <Scatter
                key={g}
                name={`Age ${g}`}
                data={data.filter((d) => d.ageGroup === g)}
                fill={AGE_COLORS[g]}
                fillOpacity={highlighted && highlighted !== g ? 0.08 : 0.4}
                animationDuration={500}
              />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-insight">Both age groups show escalating physical symptoms with higher screen time — a dose-response pattern.</div>
    </div>
  );
}
