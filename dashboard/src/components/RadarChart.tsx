import {
  Radar,
  RadarChart as ReRadar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { RadarEntry } from '../hooks/useData';
import { useHighlight } from '../hooks/useHighlight';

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

export default function RadarChartCard({ data }: { data: RadarEntry[] }) {
  const { reliance: highlighted, setReliance } = useHighlight();
  if (!data.length) return null;

  const allAxes = Object.keys(data[0]?.axes || {});
  const maxVal = Math.max(...data.flatMap((d) => Object.values(d.axes)), 10);

  const chartData = allAxes.map((axis) => {
    const row: Record<string, string | number> = { axis };
    data.forEach((entry) => {
      row[entry.type] = entry.axes[axis] ?? 0;
    });
    return row;
  });

  return (
    <div className="card">
      <div className="chart-title">AI Reliance Type Profiles</div>
      <div className="chart-desc">Behavioral and health dimensions by reliance category</div>
      <div className="chart-legend" style={{ marginBottom: 4 }}>
        {data.map((entry) => (
          <span
            key={entry.type}
            className="legend-item"
            style={{
              cursor: 'pointer',
              opacity: highlighted && highlighted !== entry.type ? 0.3 : 1,
              transition: 'opacity 0.2s',
            }}
            onClick={() => setReliance(entry.type)}
          >
            <span className="legend-dot" style={{ background: entry.color }} />
            {RELIANCE_LABELS[entry.type] || entry.type}
          </span>
        ))}
        {highlighted && (
          <span className="legend-item" style={{ color: '#6366f1', cursor: 'pointer', fontSize: '0.6rem' }} onClick={() => setReliance(null)}>
            Clear
          </span>
        )}
      </div>
      <div style={{ width: '100%', height: 260, minWidth: 0 }}>
        <ResponsiveContainer width="100%" height="100%" minWidth={100} minHeight={100}>
          <ReRadar cx="50%" cy="50%" outerRadius="70%" data={chartData}>
            <PolarGrid stroke="rgba(255,255,255,0.06)" />
            <PolarAngleAxis dataKey="axis" tick={{ fill: 'rgba(148,163,184,0.6)', fontSize: 9 }} />
            <PolarRadiusAxis
              angle={90}
              domain={[0, maxVal]}
              tick={{ fill: 'rgba(148,163,184,0.4)', fontSize: 8 }}
              tickCount={4}
            />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            {data.map((entry) => (
              <Radar
                key={entry.type}
                name={RELIANCE_LABELS[entry.type] || entry.type}
                dataKey={entry.type}
                stroke={entry.color}
                fill={entry.color}
                fillOpacity={highlighted && highlighted !== entry.type ? 0.02 : 0.12}
                strokeWidth={highlighted === entry.type ? 3 : (highlighted ? 0.5 : 2)}
                strokeOpacity={highlighted && highlighted !== entry.type ? 0.2 : 1}
                animationDuration={600}
              />
            ))}
          </ReRadar>
        </ResponsiveContainer>
      </div>
      <div className="chart-insight">High-reliance students score consistently worse across all behavioral and health dimensions.</div>
    </div>
  );
}
