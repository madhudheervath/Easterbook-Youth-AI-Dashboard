interface ChartCardProps {
  num: string;
  title: string;
  subtitle: string;
  color: string;
  narrative: string;
  children: React.ReactNode;
}

export default function ChartCard({ num, title, subtitle, color, narrative, children }: ChartCardProps) {
  return (
    <div className="chart-card-shell">
      <div className="chart-card-header">
        <div className="chart-card-number" style={{ background: color, boxShadow: `0 0 12px ${color}66` }}>
          {num}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, flex: 1, minWidth: 0 }}>
          <span className="chart-card-title">{title}</span>
          <span className="chart-card-subtitle">{subtitle}</span>
        </div>
      </div>
      <div className="chart-card-body">{children}</div>
      <div className="chart-narrative" style={{ borderLeftColor: color }}>
        <span className="chart-narrative-label">What the data shows: </span>
        {narrative}
      </div>
    </div>
  );
}
