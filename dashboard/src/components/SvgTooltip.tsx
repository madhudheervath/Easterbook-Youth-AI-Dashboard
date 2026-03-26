import { useState, useEffect } from 'react';

interface Props {
  visible: boolean;
  x: number;
  y: number;
  lines: string[];
  svgRef: React.RefObject<SVGSVGElement | null>;
}

export default function SvgTooltip({ visible, x, y, lines, svgRef }: Props) {
  const [pos, setPos] = useState({ left: 0, top: 0 });

  useEffect(() => {
    if (!visible || !svgRef.current) return;
    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    const scaleX = rect.width / (vb.width || 1);
    const scaleY = rect.height / (vb.height || 1);
    setPos({
      left: rect.left + x * scaleX,
      top: rect.top + y * scaleY - 8,
    });
  }, [visible, x, y, svgRef]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        left: pos.left,
        top: pos.top,
        transform: 'translate(-50%, -100%)',
        background: 'rgba(0,0,0,0.9)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 8,
        padding: '8px 12px',
        pointerEvents: 'none',
        zIndex: 1000,
        boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
        whiteSpace: 'nowrap',
      }}
    >
      {lines.map((line, i) => (
        <div key={i} style={{ fontSize: '0.7rem', color: i === 0 ? '#e2e8f0' : 'rgba(148,163,184,0.7)', fontWeight: i === 0 ? 600 : 400, lineHeight: 1.5 }}>
          {line}
        </div>
      ))}
    </div>
  );
}
