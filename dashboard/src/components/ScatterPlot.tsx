import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import type { UserPoint } from '../hooks/useData';
import { useHighlight } from '../hooks/useHighlight';

const RELIANCE_COLORS: Record<string, string> = {
  underreliance: '#22c55e',
  appropriate: '#f59e0b',
  overreliance: '#ef4444',
};

const RELIANCE_LABELS: Record<string, string> = {
  underreliance: 'Under-reliance',
  appropriate: 'Appropriate',
  overreliance: 'Over-reliance',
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

function linearRegression(data: { x: number; y: number }[]) {
  const n = data.length;
  if (n < 2) return null;
  let sx = 0, sy = 0, sxy = 0, sx2 = 0;
  for (const d of data) {
    sx += d.x;
    sy += d.y;
    sxy += d.x * d.y;
    sx2 += d.x * d.x;
  }
  const denom = n * sx2 - sx * sx;
  if (Math.abs(denom) < 1e-10) return null;
  const slope = (n * sxy - sx * sy) / denom;
  const intercept = (sy - slope * sx) / n;
  return { slope, intercept };
}

export default function ScatterPlotChart({ data }: { data: UserPoint[] }) {
  const { reliance: highlighted, setReliance } = useHighlight();
  const groups = Object.keys(RELIANCE_COLORS);

  const pctData = data.map((d) => ({
    ...d,
    reliancePct: +(d.relianceBaseline * 100).toFixed(1),
    verificationPct: +(d.verificationRate * 100).toFixed(1),
  }));

  const reg = linearRegression(pctData.map((d) => ({ x: d.reliancePct, y: d.verificationPct })));

  const xVals = pctData.map((d) => d.reliancePct);
  const xMin = 0;
  const xMax = Math.ceil(Math.max(...xVals, 10) / 10) * 10;

  return (
    <div className="card">
      <div className="chart-title">AI Reliance vs. Verification Rate</div>
      <div className="chart-desc">Per-student averages with linear trend line (values in %)</div>
      <div className="chart-legend">
        {groups.map((g) => (
          <span
            key={g}
            className="legend-item"
            style={{ cursor: 'pointer', opacity: highlighted && highlighted !== g ? 0.3 : 1, transition: 'opacity 0.2s' }}
            onClick={() => setReliance(g)}
          >
            <span className="legend-dot" style={{ background: RELIANCE_COLORS[g] }} />{RELIANCE_LABELS[g]}
          </span>
        ))}
        {highlighted && <span className="legend-item" style={{ color: '#6366f1', cursor: 'pointer', fontSize: '0.6rem' }} onClick={() => setReliance(null)}>Clear filter</span>}
      </div>
      <div style={{ width: '100%', height: 260, minWidth: 0 }}>
        <ResponsiveContainer width="100%" height="100%" minWidth={100} minHeight={100}>
          <ScatterChart margin={{ top: 8, right: 12, bottom: 24, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="reliancePct"
              type="number"
              name="Reliance"
              tick={{ fill: 'rgba(148,163,184,0.5)', fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
              domain={[xMin, xMax]}
              label={{ value: 'AI Reliance (%)', position: 'bottom', offset: 6, fill: 'rgba(148,163,184,0.4)', fontSize: 10 }}
            />
            <YAxis
              dataKey="verificationPct"
              type="number"
              name="Verification"
              tick={{ fill: 'rgba(148,163,184,0.5)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              label={{ value: 'Verification Rate (%)', angle: -90, position: 'insideLeft', fill: 'rgba(148,163,184,0.4)', fontSize: 10, offset: 10 }}
            />
            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={(v: unknown, name: unknown) => [
                `${Number(v).toFixed(1)}%`,
                String(name) === 'reliancePct' ? 'Reliance' : 'Verification',
              ]}
            />
            {reg && (
              <ReferenceLine
                segment={[
                  { x: xMin, y: reg.intercept + reg.slope * xMin },
                  { x: xMax, y: reg.intercept + reg.slope * xMax },
                ]}
                stroke="rgba(148,163,184,0.3)"
                strokeWidth={1.5}
                strokeDasharray="6 3"
              />
            )}
            {groups.map((g) => (
              <Scatter
                key={g}
                name={RELIANCE_LABELS[g]}
                data={pctData.filter((d) => d.relianceType === g)}
                fill={RELIANCE_COLORS[g]}
                fillOpacity={highlighted && highlighted !== g ? 0.1 : 0.65}
                r={highlighted === g ? 5 : 4}
                animationDuration={500}
              />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-insight">Clear inverse relationship — higher AI reliance correlates with lower verification, revealing uncritical acceptance of AI outputs.</div>
    </div>
  );
}
