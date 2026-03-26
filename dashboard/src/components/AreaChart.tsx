import {
  AreaChart as ReAreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import type { DailyTotal } from '../hooks/useData';

const TOOLTIP_STYLE = {
  background: 'rgba(0,0,0,0.85)',
  backdropFilter: 'blur(16px)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 10,
  fontSize: 12,
  color: '#e2e8f0',
  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
};

export default function DailyAreaChart({ data }: { data: DailyTotal[] }) {
  const avg = data.length > 0 ? Math.round(data.reduce((s, d) => s + d.totalPrompts, 0) / data.length) : 0;

  return (
    <div className="card">
      <div className="chart-title">Daily AI Prompt Volume</div>
      <div className="chart-desc">Total prompts per day across observation window</div>
      <div style={{ width: '100%', height: 220, minWidth: 0 }}>
        <ResponsiveContainer width="100%" height="100%" minWidth={100} minHeight={100}>
          <ReAreaChart data={data} margin={{ top: 8, right: 12, bottom: 20, left: 0 }}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="day"
              tick={{ fill: 'rgba(148,163,184,0.5)', fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
              tickFormatter={(d: number) => `D${d}`}
              label={{ value: 'Day', position: 'bottom', offset: 4, fill: 'rgba(148,163,184,0.4)', fontSize: 10 }}
            />
            <YAxis
              tick={{ fill: 'rgba(148,163,184,0.5)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Total Prompts', angle: -90, position: 'insideLeft', fill: 'rgba(148,163,184,0.4)', fontSize: 10, offset: 10 }}
            />
            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              formatter={(v: unknown) => [Number(v).toLocaleString(), 'Prompts']}
              labelFormatter={(l: unknown) => `Day ${l}`}
            />
            {avg > 0 && (
              <ReferenceLine
                y={avg}
                stroke="#f59e0b"
                strokeDasharray="6 3"
                strokeWidth={1.5}
                label={{ value: `Avg: ${avg.toLocaleString()}`, position: 'right', fill: '#f59e0b', fontSize: 10 }}
              />
            )}
            <Area
              type="monotone"
              dataKey="totalPrompts"
              stroke="#6366f1"
              strokeWidth={2}
              fill="url(#areaGrad)"
              dot={{ r: 3, fill: '#6366f1', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#818cf8', stroke: '#6366f1', strokeWidth: 2 }}
              animationDuration={800}
            />
          </ReAreaChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-insight">Prompt volume remains consistently high across the observation window — students show sustained heavy reliance on AI tools.</div>
    </div>
  );
}
