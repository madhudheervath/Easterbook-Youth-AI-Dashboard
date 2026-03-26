import { useState } from 'react';
import './index.css';
import { useData } from './hooks/useData';
import type { Filters } from './hooks/useData';
import { useReveal } from './hooks/useReveal';
import { HighlightProvider, useHighlight } from './hooks/useHighlight';
import FilterPanel from './components/FilterPanel';
import KpiCards from './components/KpiCards';
import GaugeCard from './components/GaugeCard';
import DailyAreaChart from './components/AreaChart';
import DotStrip from './components/DotStrip';
import WaffleChart from './components/WaffleChart';
import ScatterPlotChart from './components/ScatterPlot';
import SlopeChart from './components/SlopeChart';
import HeatmapChart from './components/HeatmapChart';
import BubbleScatter from './components/BubbleScatter';
import DumbbellChart from './components/DumbbellChart';
import PackedBubble from './components/PackedBubble';
import RadarChartCard from './components/RadarChart';

function RevealSection({ children, className = '', style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} className={`reveal ${className}`} style={style}>{children}</div>;
}

function SectionHeader({ title, color, narrative }: { title: string; color: string; narrative: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="reveal span-full" style={{ paddingTop: 6 }}>
      <div className="section-header">
        <span className="section-dot" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
        <span className="section-title" style={{ color }}>{title}</span>
        <span className="section-line" />
      </div>
      <div className="callout" style={{ borderLeftColor: color, background: `${color}08`, marginTop: 6 }}>{narrative}</div>
    </div>
  );
}

const DEFAULT_FILTERS: Filters = {
  age: 'all',
  reliance: new Set(['overreliance', 'appropriate', 'underreliance']),
  dayRange: [1, 15],
  metric: 'all',
};

const RELIANCE_LABELS: Record<string, string> = {
  underreliance: 'Under-reliance',
  appropriate: 'Appropriate',
  overreliance: 'Over-reliance',
};

function HighlightBanner() {
  const { reliance, ageGroup, clear } = useHighlight();
  if (!reliance && !ageGroup) return null;

  const parts: string[] = [];
  if (reliance) parts.push(RELIANCE_LABELS[reliance] || reliance);
  if (ageGroup) parts.push(`Age ${ageGroup}`);

  return (
    <div className="highlight-banner">
      <span style={{ fontSize: 11, color: 'rgba(148,163,184,0.7)' }}>Highlighting:</span>
      {parts.map((p) => (
        <span key={p} className="highlight-badge">{p}</span>
      ))}
      <button onClick={clear} className="highlight-clear">Clear All</button>
    </div>
  );
}

function DashboardContent() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const { data, loading } = useData(filters);

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#050505',
        flexDirection: 'column',
        gap: 20,
      }}>
        <div style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          border: '3px solid rgba(255,255,255,0.06)',
          borderTop: '3px solid #6366f1',
          animation: 'spin 0.9s linear infinite',
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <div style={{ color: '#475569', fontSize: '0.9rem' }}>Loading dashboard...</div>
      </div>
    );
  }

  const showCognitive = filters.metric === 'all' || filters.metric === 'cognitive';
  const showPhysical = filters.metric === 'all' || filters.metric === 'physical';
  const showSocial = filters.metric === 'all' || filters.metric === 'social';

  return (
    <div className="dashboard">
      <HighlightBanner />
      <header className="dash-header">
        <div className="dash-header-center">
          <span className="dash-title">Eastbrook Youth AI Well-Being</span>
          <div className="dash-subtitle">Understanding how AI shapes student health, cognition & social behavior</div>
        </div>
      </header>

      <FilterPanel filters={filters} onChange={setFilters} />

      {data.heroStats && (
        <RevealSection className="dash-grid grid-4" style={{ marginBottom: 14 }}>
          <KpiCards stats={data.heroStats} />
        </RevealSection>
      )}

      {data.heroStats && (
        <RevealSection className="dash-grid grid-3" style={{ marginBottom: 14 }}>
          <GaugeCard label="Screen Time" value={data.heroStats.avgScreenTime} max={10} unit=" hrs" color="#f59e0b" sublabel="Average daily hours" />
          <GaugeCard label="Verification Rate" value={data.heroStats.avgVerificationRate} max={100} unit="%" color="#ef4444" sublabel="Fact-checking frequency" />
          <GaugeCard label="Eye Dryness" value={data.heroStats.avgEyeDryness} max={10} unit="" color="#a855f7" sublabel="Severity score (0-10)" />
        </RevealSection>
      )}

      <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
        <SectionHeader
          title="AI Adoption Scale"
          color="#6366f1"
          narrative="Students generate over 14,000 AI prompts daily. The sheer volume reveals a generation deeply embedded in AI-assisted workflows — but at what cognitive cost?"
        />
      </div>
      <RevealSection className="dash-grid grid-2" style={{ marginBottom: 14 }}>
        <DailyAreaChart data={data.dailyTotals} />
        <DotStrip data={data.dotStrip} />
      </RevealSection>

      {showCognitive && (
        <>
          <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
            <SectionHeader
              title="The Cognitive Divide"
              color="#f59e0b"
              narrative="As AI reliance grows, verification plummets. Higher-complexity tasks — where critical thinking matters most — see the steepest drop in fact-checking behavior."
            />
          </div>
          {data.waffle && (
            <RevealSection className="dash-grid grid-2" style={{ marginBottom: 14 }}>
              <WaffleChart data={data.waffle} />
              <SlopeChart data={data.slope} />
            </RevealSection>
          )}
          <RevealSection className="dash-grid" style={{ gridTemplateColumns: '1fr', marginBottom: 14 }}>
            <ScatterPlotChart data={data.perUser} />
          </RevealSection>
        </>
      )}

      {showPhysical && (
        <>
          <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
            <SectionHeader
              title="Physical Health Toll"
              color="#ef4444"
              narrative="Extended screen sessions take a measurable toll. Eye dryness and neck pain escalate sharply with session duration — the body keeps score of digital overuse."
            />
          </div>
          <RevealSection className="dash-grid" style={{ gridTemplateColumns: '1fr', marginBottom: 14 }}>
            <HeatmapChart data={data.heatmap} />
          </RevealSection>
          <RevealSection className="dash-grid grid-2" style={{ marginBottom: 14 }}>
            <BubbleScatter data={data.bubbleScatter} />
            <DumbbellChart data={data.dumbbell} />
          </RevealSection>
        </>
      )}

      {showSocial && (
        <>
          <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
            <SectionHeader
              title="Social & Emotional Landscape"
              color="#a855f7"
              narrative="Beyond academics and health, AI usage reshapes social behaviors and emotional patterns. High-reliance students show distinct profiles across every measured dimension."
            />
          </div>
          <RevealSection className="dash-grid grid-2" style={{ marginBottom: 14 }}>
            <PackedBubble data={data.packedBubble} />
            <RadarChartCard data={data.radar} />
          </RevealSection>
        </>
      )}

      <footer className="dash-footer">
        Eastbrook Youth AI Well-Being Study &middot; Week 7 Analysis &middot; Days 1&ndash;15<br />
        Data: synthetic_eastbrook_user_day.csv &middot; All metrics computed from student-day observations
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <HighlightProvider>
      <DashboardContent />
    </HighlightProvider>
  );
}
