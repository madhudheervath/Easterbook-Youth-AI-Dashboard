import { useState } from 'react';
import './index.css';
import { useData } from './hooks/useData';
import type { Filters } from './hooks/useData';
import { useReveal } from './hooks/useReveal';
import { HighlightProvider, useHighlight } from './hooks/useHighlight';
import FilterPanel from './components/FilterPanel';
import KpiCards from './components/KpiCards';
import GaugeCard from './components/GaugeCard';
import ChartCard from './components/ChartCard';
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

function SectionHeader({ title, color }: { title: string; color: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="reveal span-full" style={{ paddingTop: 6 }}>
      <div className="section-header">
        <span className="section-dot" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
        <span className="section-title" style={{ color }}>{title}</span>
        <span className="section-line" />
      </div>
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

const NARRATIVES = {
  area: "Students in the AS-IS phase generate an average of 14,119 AI prompts daily, remaining consistently elevated across all 15 observation days. This volume aligns with Pew Research Center (2025), which found 64% of U.S. teens use AI chatbots and ~30% engage daily — confirming Eastbrook's pattern reflects a documented generational shift in AI dependency, not an outlier phenomenon.",
  dotstrip: "Over-reliant students consistently cluster toward higher daily prompt volumes, separating visibly from appropriate and under-reliant peers. This directly validates Pitts et al. (2025), who identified three empirically distinct reliance categories — overreliance, appropriate reliance, and underreliance — each predicting meaningfully different academic and behavioral outcomes.",
  waffle: "Only 56% of AI-generated outputs are independently verified by students before acceptance, leaving 44% of AI content unexamined. Zhang et al. (2024) demonstrated that without active verification behavior, ChatGPT use negatively impacts learning efficiency — making this 56% rate a critical risk indicator rather than a minor behavioral preference at the formative cognitive stage.",
  slope: "Verification rate drops 25.6 percentage points — from 66% on low-complexity to 40.4% on high-complexity tasks — precisely where critical evaluation is most needed. Lyell & Coiera (2017) demonstrated across 40 studies that automation bias intensifies under high cognitive load: harder tasks increase blind trust in automated systems rather than prompting more careful scrutiny.",
  scatter: "Students with higher AI reliance baselines show consistently lower verification rates, forming a clear inverse relationship across the population. Zhai et al. (2024) attribute this to cognitive heuristics: high-reliance users develop a preference for fast, effortless AI acceptance over slow analytical verification — a pattern that persists even when accuracy stakes are elevated.",
  heatmap: "Eye dryness severity escalates systematically with session duration, persisting across all 15 AS-IS observation days with no natural relief pattern. Rajani et al. (2022) identified the clinical mechanism: prolonged screen exposure reduces blink rate, destabilizing the tear film and causing progressive digital eye strain — confirming the physical toll compounds daily without session limits or mandatory breaks.",
  bubble: "Students with screen time exceeding 8 hours show combined eye dryness and neck pain scores well above clinical concern thresholds. Almutairi et al. (2024) found students with >5 hours of daily screen time have 3.7× higher odds of neck disability (OR 3.703, p=0.005), while Sandoval et al. (2025) confirmed portable devices as the primary driver of cervical musculoskeletal strain — both studies directly predict the Eastbrook symptom pattern.",
  dumbbell: "Students in long sessions (>180 min) show eye dryness of 8.39/10 versus 2.39/10 for short sessions — a 3.5× severity differential from session length alone. The Norwegian Institute of Public Health (2024) umbrella review confirmed a dose-response relationship between continuous screen exposure and physical discomfort in adolescents, making unbroken session duration the single most controllable physical health risk factor in this data.",
  packed: "Beyond academics, AI is woven into students' emotional lives — mood check-ins, serious topic discussions, and PII sharing occur at daily scale. The APA (2025) health advisory specifically warns that adolescents are less equipped than adults to distinguish AI-simulated empathy from genuine human connection, creating attachment dependencies that displace healthy peer relationship development during a critical social formation period.",
  radar: "Over-reliant students show distinctly worse profiles across every measured dimension — lower verification rates, higher harmful content exposure, and reduced confidence operating without AI. Clark (2025) found that 32% of AI therapeutic interactions with teenagers endorsed harmful proposals when tested, underscoring that these differential behavioral profiles carry direct safety implications beyond academic performance.",
};

function CascadeEffect() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="reveal span-full" style={{ marginTop: 8 }}>
      <div className="cascade-section">
        <div className="cascade-header">
          <div className="cascade-num">◆</div>
          <span className="cascade-title">Cascade Effect — AI Impact Summary</span>
        </div>
        <div className="cascade-grid">
          <div className="cascade-tile">
            <div className="cascade-icon">⚡</div>
            <div className="cascade-metric" style={{ color: '#6366f1' }}>14,119</div>
            <div className="cascade-metric-label">prompts / day</div>
            <div className="cascade-metric-desc">Total Daily AI Prompt Load</div>
          </div>
          <div className="cascade-tile">
            <div className="cascade-icon">✗</div>
            <div className="cascade-metric" style={{ color: '#ef4444' }}>44%</div>
            <div className="cascade-metric-label">of outputs unverified</div>
            <div className="cascade-metric-desc">Students Skipping Verification</div>
          </div>
          <div className="cascade-tile">
            <div className="cascade-icon">👁</div>
            <div className="cascade-metric" style={{ color: '#a855f7' }}>7.1 / 10</div>
            <div className="cascade-metric-label">severity score</div>
            <div className="cascade-metric-desc">Average Eye Dryness Rating</div>
          </div>
          <div className="cascade-tile">
            <div className="cascade-icon">⏱</div>
            <div className="cascade-metric" style={{ color: '#f59e0b' }}>8.6 hrs</div>
            <div className="cascade-metric-label">per student / day</div>
            <div className="cascade-metric-desc">Average Daily Screen Time</div>
          </div>
        </div>
        <div className="cascade-narrative">
          Incomplete AI verification triggers a compounding cognitive cascade: each unverified AI output that is accepted as fact reduces the student's critical evaluation threshold for the next interaction. Over 15 AS-IS observation days, this produces measurably lower verification rates on high-complexity tasks (40.4%), rising physical discomfort scores, and behavioral over-dependence patterns consistent with automation bias as documented by Lyell &amp; Coiera (2017). Without a systematic intervention — session limits, real-time verification prompts, and educator dashboards — the cascade will amplify as AI tool access expands. This platform represents the evidence base required for evidence-driven intervention design.
        </div>
        <div className="citations-strip">
          Pew Research Center (2025) &middot; Common Sense Media (2025) &middot; APA (2025) &middot; Zhang et al. (2024) &middot; Lyell &amp; Coiera (2017) &middot; Pitts et al. (2025) &middot; Rajani et al. (2022) &middot; Almutairi et al. (2024) &middot; Norwegian NIPH (2024) &middot; Sandoval et al. (2025) &middot; Zhai et al. (2024) &middot; Clark (2025)
        </div>
      </div>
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
        <div className="dash-header-left">
          <span className="dash-title">Eastbrook Youth AI Well-Being Initiative</span>
          <div className="dash-subtitle">Week 7 AS-IS Analysis &middot; Saint Louis University MIF 2026 &middot; Information Systems &middot; Dr. Tatiana Cardona</div>
        </div>
        <div className="dataset-badge">
          DATASET: AS-IS &middot; WEEK 7 &middot; DAYS 1–15 &middot; 400 STUDENTS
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
        <SectionHeader title="AI Adoption Scale" color="#6366f1" />
      </div>
      <RevealSection className="dash-grid grid-2" style={{ marginBottom: 14 }}>
        <ChartCard num="01" title="Daily AI Prompt Volume" subtitle="Total prompts per day across observation window" color="#6366f1" narrative={NARRATIVES.area}>
          <DailyAreaChart data={data.dailyTotals} />
        </ChartCard>
        <ChartCard num="02" title="Prompt Distribution by Reliance" subtitle="All 6,000 student-day observations" color="#6366f1" narrative={NARRATIVES.dotstrip}>
          <DotStrip data={data.dotStrip} />
        </ChartCard>
      </RevealSection>

      {showCognitive && (
        <>
          <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
            <SectionHeader title="The Cognitive Divide" color="#f59e0b" />
          </div>
          {data.waffle && (
            <RevealSection className="dash-grid grid-2" style={{ marginBottom: 14 }}>
              <ChartCard num="03" title="Verification Waffle" subtitle="Each cell = 1% of all AI outputs" color="#f59e0b" narrative={NARRATIVES.waffle}>
                <WaffleChart data={data.waffle} />
              </ChartCard>
              <ChartCard num="04" title="Verification Drop by Task Complexity" subtitle="How verification rate (%) falls as task difficulty rises" color="#f59e0b" narrative={NARRATIVES.slope}>
                <SlopeChart data={data.slope} />
              </ChartCard>
            </RevealSection>
          )}
          <RevealSection className="dash-grid" style={{ gridTemplateColumns: '1fr', marginBottom: 14 }}>
            <ChartCard num="05" title="AI Reliance vs. Verification Rate" subtitle="Per-student averages across observation window" color="#f59e0b" narrative={NARRATIVES.scatter}>
              <ScatterPlotChart data={data.perUser} />
            </ChartCard>
          </RevealSection>
        </>
      )}

      {showPhysical && (
        <>
          <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
            <SectionHeader title="Physical Health Toll" color="#ef4444" />
          </div>
          <RevealSection className="dash-grid" style={{ gridTemplateColumns: '1fr', marginBottom: 14 }}>
            <ChartCard num="06" title="Eye Dryness by Session Duration × Day" subtitle="Severity score (0–10) across 15 observation days" color="#ef4444" narrative={NARRATIVES.heatmap}>
              <HeatmapChart data={data.heatmap} />
            </ChartCard>
          </RevealSection>
          <RevealSection className="dash-grid grid-2" style={{ marginBottom: 14 }}>
            <ChartCard num="07" title="Screen Time vs. Physical Symptoms" subtitle="Bubble size = daily AI prompt volume" color="#ef4444" narrative={NARRATIVES.bubble}>
              <BubbleScatter data={data.bubbleScatter} />
            </ChartCard>
            <ChartCard num="08" title="Session Duration vs. Physical Symptoms" subtitle="Short vs. long session comparison" color="#ef4444" narrative={NARRATIVES.dumbbell}>
              <DumbbellChart data={data.dumbbell} />
            </ChartCard>
          </RevealSection>
        </>
      )}

      {showSocial && (
        <>
          <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
            <SectionHeader title="Social & Emotional Landscape" color="#a855f7" />
          </div>
          <RevealSection className="dash-grid grid-2" style={{ marginBottom: 14 }}>
            <ChartCard num="09" title="Social Behavior Landscape" subtitle="Frequency of AI-mediated social behaviors" color="#a855f7" narrative={NARRATIVES.packed}>
              <PackedBubble data={data.packedBubble} />
            </ChartCard>
            <ChartCard num="10" title="Behavioral Profile by Reliance Type" subtitle="Multi-dimensional comparison across reliance groups" color="#a855f7" narrative={NARRATIVES.radar}>
              <RadarChartCard data={data.radar} />
            </ChartCard>
          </RevealSection>
        </>
      )}

      <div className="dash-grid" style={{ gridTemplateColumns: '1fr' }}>
        <CascadeEffect />
      </div>

      <footer className="dash-footer">
        Eastbrook Youth AI Well-Being Study &middot; Week 7 AS-IS Analysis &middot; Days 1–15 &middot; 400 Students<br />
        Dataset: synthetic_eastbrook_user_day.csv (12,000 rows) &middot; Saint Louis University MIF 2026 &middot; Dr. Tatiana Cardona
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
