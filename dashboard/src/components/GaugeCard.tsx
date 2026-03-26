import { useEffect, useRef, useState } from 'react';

interface Props {
  label: string;
  value: number;
  max: number;
  unit: string;
  color: string;
  sublabel?: string;
}

export default function GaugeCard({ label, value, max, unit, color, sublabel }: Props) {
  const [animVal, setAnimVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    started.current = false;
    setAnimVal(0);
  }, [value]);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        obs.disconnect();
        const t0 = performance.now();
        function tick(now: number) {
          const p = Math.min((now - t0) / 1200, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setAnimVal(value * ease);
          if (p < 1) requestAnimationFrame(tick);
          else setAnimVal(value);
        }
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  const pct = animVal / max;
  const angle = -135 + pct * 270;
  const r = 46;
  const cx = 65;
  const cy = 56;

  const arcPath = (startAngle: number, endAngle: number) => {
    const s = (startAngle * Math.PI) / 180;
    const e = (endAngle * Math.PI) / 180;
    const x1 = cx + r * Math.cos(s);
    const y1 = cy + r * Math.sin(s);
    const x2 = cx + r * Math.cos(e);
    const y2 = cy + r * Math.sin(e);
    const large = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  };

  const needleAngle = angle;
  const nr = 36;
  const nx = cx + nr * Math.cos((needleAngle * Math.PI) / 180);
  const ny = cy + nr * Math.sin((needleAngle * Math.PI) / 180);

  return (
    <div ref={ref} className="card" style={{ textAlign: 'center' }}>
      <div className="chart-title">{label}</div>
      {sublabel && <div style={{ fontSize: '0.62rem', color: 'rgba(148,163,184,0.5)', marginBottom: 6 }}>{sublabel}</div>}
      <svg viewBox="0 0 130 110" style={{ width: '100%', maxWidth: 200, margin: '0 auto', display: 'block' }}>
        <path d={arcPath(-135, 135)} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={9} strokeLinecap="round" />
        {pct > 0.001 && (
          <path d={arcPath(-135, Math.min(angle, 134.9))} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 4px ${color}40)` }} />
        )}
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#e2e8f0" strokeWidth={2} strokeLinecap="round" style={{ transition: 'all 0.3s ease' }} />
        <circle cx={cx} cy={cy} r={3.5} fill="#e2e8f0" />
        <text x={cx} y={cy + 20} textAnchor="middle" fill={color} fontSize={15} fontWeight={800}>
          {animVal.toFixed(max <= 10 ? 1 : 0)}{unit}
        </text>
        <text x={14} y={86} textAnchor="start" fill="rgba(148,163,184,0.4)" fontSize={8}>0</text>
        <text x={116} y={86} textAnchor="end" fill="rgba(148,163,184,0.4)" fontSize={8}>{max}</text>
      </svg>
    </div>
  );
}
