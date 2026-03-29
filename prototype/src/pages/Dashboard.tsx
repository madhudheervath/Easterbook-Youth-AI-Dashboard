import { useState } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, ScatterChart, Scatter, ZAxis,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from 'recharts'

const DAILY_DATA = [
  { day: 'D1', prompts: 14090, avgPrompts: 35.2, verify: 56.6, screenTime: 8.3, eyeDry: 6.8 },
  { day: 'D2', prompts: 14151, avgPrompts: 35.4, verify: 56.0, screenTime: 8.4, eyeDry: 6.9 },
  { day: 'D3', prompts: 13921, avgPrompts: 34.8, verify: 56.1, screenTime: 8.2, eyeDry: 7.0 },
  { day: 'D4', prompts: 14542, avgPrompts: 36.4, verify: 56.3, screenTime: 8.7, eyeDry: 7.0 },
  { day: 'D5', prompts: 14263, avgPrompts: 35.7, verify: 56.4, screenTime: 8.5, eyeDry: 7.1 },
  { day: 'D6', prompts: 13993, avgPrompts: 35.0, verify: 54.5, screenTime: 8.4, eyeDry: 7.1 },
  { day: 'D7', prompts: 13936, avgPrompts: 34.8, verify: 56.2, screenTime: 8.3, eyeDry: 7.0 },
  { day: 'D8', prompts: 14123, avgPrompts: 35.3, verify: 57.2, screenTime: 8.5, eyeDry: 7.2 },
  { day: 'D9', prompts: 14111, avgPrompts: 35.3, verify: 55.9, screenTime: 8.6, eyeDry: 7.1 },
  { day: 'D10', prompts: 14195, avgPrompts: 35.5, verify: 56.8, screenTime: 8.7, eyeDry: 7.2 },
  { day: 'D11', prompts: 14001, avgPrompts: 35.0, verify: 56.3, screenTime: 8.5, eyeDry: 7.0 },
  { day: 'D12', prompts: 14358, avgPrompts: 35.9, verify: 56.3, screenTime: 8.8, eyeDry: 7.3 },
  { day: 'D13', prompts: 13857, avgPrompts: 34.6, verify: 55.7, screenTime: 8.9, eyeDry: 7.2 },
  { day: 'D14', prompts: 14019, avgPrompts: 35.0, verify: 55.5, screenTime: 8.7, eyeDry: 7.1 },
  { day: 'D15', prompts: 14230, avgPrompts: 35.6, verify: 54.4, screenTime: 8.6, eyeDry: 7.1 },
]

const VERIFY_BY_COMPLEXITY = [
  { complexity: 'Low', rate: 66.0 },
  { complexity: 'Medium', rate: 53.6 },
  { complexity: 'High', rate: 40.4 },
]

const RELIANCE_DIST = [
  { name: 'Over-Reliant', value: 12.4, color: '#EF4444', count: 50 },
  { name: 'Appropriate', value: 84.1, color: '#3B82F6', count: 336 },
  { name: 'Under-Reliant', value: 3.5, color: '#10B981', count: 14 },
]

const SESSION_VS_SYMPTOMS = [
  { duration: '<60 min', eyeDry: 2.39, neckPain: 1.99 },
  { duration: '60–120 min', eyeDry: 5.1, neckPain: 4.2 },
  { duration: '120–180 min', eyeDry: 6.8, neckPain: 5.6 },
  { duration: '>180 min', eyeDry: 8.39, neckPain: 7.0 },
]

const SOCIAL_BEHAVIOR = [
  { label: 'Social Messaging', pct: 37, risk: 'medium' },
  { label: 'Serious Topics', pct: 28.6, risk: 'high' },
  { label: 'PII Shared', pct: 13, risk: 'critical' },
]

const RADAR_DATA = [
  { axis: 'Verification', over: 36, appropriate: 58, under: 76 },
  { axis: 'Serious Topics', over: 33, appropriate: 28, under: 17 },
  { axis: 'PII Shared', over: 14, appropriate: 13, under: 12 },
  { axis: 'Harmful Exposure', over: 15, appropriate: 13, under: 11 },
  { axis: 'Confidence w/o AI', over: 67, appropriate: 77, under: 89 },
]

const AT_RISK_STUDENTS = [
  { name: 'Jayden K.', grade: '8th', reliance: 'Over', risk: 91, verify: 18, lastSession: '10 min ago' },
  { name: 'Liam D.', grade: '8th', reliance: 'Over', risk: 88, verify: 21, lastSession: '5 min ago' },
  { name: 'James N.', grade: '8th', reliance: 'Over', risk: 85, verify: 24, lastSession: '15 min ago' },
  { name: 'Aiden M.', grade: '8th', reliance: 'Over', risk: 82, verify: 32, lastSession: '25 min ago' },
  { name: 'Olivia H.', grade: '7th', reliance: 'Over', risk: 79, verify: 27, lastSession: '20 min ago' },
  { name: 'Ethan W.', grade: '8th', reliance: 'Over', risk: 76, verify: 29, lastSession: '40 min ago' },
  { name: 'Noah J.', grade: '8th', reliance: 'Over', risk: 73, verify: 35, lastSession: '30 min ago' },
]

type Focus = 'all' | 'cognitive' | 'physical' | 'social'
type TimeRange = 'week1' | 'week2' | 'all'

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState<TimeRange>('all')
  const [focus, setFocus] = useState<Focus>('all')

  const filtered = timeRange === 'week1' ? DAILY_DATA.slice(0, 7)
    : timeRange === 'week2' ? DAILY_DATA.slice(7) : DAILY_DATA

  const showSection = (s: Focus) => focus === 'all' || focus === s

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        <div>
          <h1 className="section-title">📊 Analytics Dashboard</h1>
          <p className="section-sub" style={{ marginBottom: 0 }}>
            AS-IS analysis across 400 students — Week 7, Days 1–15 — sourced from 12,000 student-day observations.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {([
            { key: 'week1' as TimeRange, label: 'D1–D7' },
            { key: 'week2' as TimeRange, label: 'D8–D15' },
            { key: 'all' as TimeRange, label: 'All Days' },
          ]).map(t => (
            <button key={t.key} className={`btn btn-sm ${timeRange === t.key ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTimeRange(t.key)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, marginBottom: 14 }}>
        {[
          { label: 'Daily AI Prompts', val: '14,119', color: 'var(--accent)', sub: 'total across 400 students', cite: 'Peer baseline: 64% daily chatbot users · Pew 2025' },
          { label: 'Avg Screen Time', val: '8.6 hrs', color: 'var(--amber)', sub: 'per student per day', cite: 'Risk threshold: >5 hrs/day · Almutairi et al. 2024' },
          { label: 'Verification Rate', val: '56%', color: 'var(--red)', sub: 'of AI outputs fact-checked', cite: 'Benchmark concern: <60% · Zhang et al. 2024' },
          { label: 'Eye Dryness', val: '7.1 / 10', color: '#8B5CF6', sub: 'average severity rating', cite: 'Clinical concern: >5/10 · Rajani et al. 2022' },
          { label: 'Students at Risk', val: '152', color: 'var(--red)', sub: '38% of cohort (score > 70)', cite: 'Intervention threshold: risk > 70' },
        ].map(k => (
          <div key={k.label} className="card kpi-tile" style={{ padding: '10px 8px' }}>
            <div className="kpi-val" style={{ color: k.color, fontSize: 'clamp(1rem,1.6vw,1.4rem)' }}>{k.val}</div>
            <div className="kpi-label">{k.label}</div>
            <div style={{ fontSize: '0.58rem', color: 'var(--text-secondary)', marginTop: 3, lineHeight: 1.3, fontStyle: 'italic' }}>{k.cite}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--navy)', lineHeight: '28px' }}>Focus:</span>
        {([
          { key: 'all' as Focus, label: 'All Sections' },
          { key: 'cognitive' as Focus, label: 'Cognitive' },
          { key: 'physical' as Focus, label: 'Physical' },
          { key: 'social' as Focus, label: 'Social' },
        ]).map(f => (
          <button key={f.key} className={`btn btn-sm ${focus === f.key ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFocus(f.key)}>
            {f.label}
          </button>
        ))}
      </div>

      {showSection('cognitive') && (
        <>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: 8 }}>
            Cognitive &amp; AI Usage
          </div>

          <div className="grid-2" style={{ gap: 10, marginBottom: 14 }}>
            <div className="card">
              <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
                Daily Prompt Volume
              </h3>
              <div style={{ width: '100%', height: 180, minHeight: 180 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={filtered}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis domain={[13000, 15000]} tick={{ fontSize: 10, fill: '#64748B' }} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                    <Tooltip formatter={(v) => Number(v).toLocaleString()} />
                    <Area type="monotone" dataKey="prompts" stroke="#8B5CF6" fill="#EDE9FE" strokeWidth={2} name="Total Prompts" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                Prompt volume remains consistently high at ~14,100/day — averaging 35 prompts per student per day across the 15-day window.
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
                Verification by Task Complexity
              </h3>
              <div style={{ width: '100%', height: 180, minHeight: 180 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={VERIFY_BY_COMPLEXITY}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="complexity" tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748B' }} />
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Area type="monotone" dataKey="rate" stroke="#F59E0B" fill="#FEF3C7" strokeWidth={2} name="Verification %" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                Verification drops from 66% (low complexity) to 40.4% (high complexity) — students skip fact-checking on harder tasks when AI help is most risky.
              </p>
            </div>
          </div>

          <div className="grid-2" style={{ gap: 10, marginBottom: 14 }}>
            <div className="card">
              <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
                AI Reliance Distribution
              </h3>
              <div style={{ width: '100%', height: 200, minHeight: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={RELIANCE_DIST} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {RELIANCE_DIST.map(e => <Cell key={e.name} fill={e.color} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                84% use AI appropriately, but 12.4% (≈50 students) are over-reliant — these students show the lowest verification rates and highest risk scores.
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
                Daily Verification Trend
              </h3>
              <div style={{ width: '100%', height: 200, minHeight: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={filtered}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis domain={[50, 60]} tick={{ fontSize: 10, fill: '#64748B' }} />
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Line type="monotone" dataKey="verify" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 3, fill: '#EF4444' }} name="Verification %" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                Average verification hovers at 56% — consistently below the 60% benchmark (Zhang et al. 2024). A slight downward trend appears by Day 15 (54.4%).
              </p>
            </div>
          </div>
        </>
      )}

      {showSection('physical') && (
        <>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#8B5CF6', textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: 8 }}>
            Physical Health Impact
          </div>

          <div className="grid-2" style={{ gap: 10, marginBottom: 14 }}>
            <div className="card">
              <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
                Screen Time vs Eye Dryness (Daily)
              </h3>
              <div style={{ width: '100%', height: 200, minHeight: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="screenTime" name="Screen Time (hrs)" tick={{ fontSize: 10, fill: '#64748B' }} domain={[8, 9.2]} type="number" />
                    <YAxis dataKey="eyeDry" name="Eye Dryness" tick={{ fontSize: 10, fill: '#64748B' }} domain={[6.5, 7.5]} type="number" />
                    <ZAxis range={[60, 120]} />
                    <Tooltip content={({ payload }) => {
                      if (!payload?.length) return null
                      const d = payload[0].payload
                      return (
                        <div style={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 8, padding: '6px 10px', fontSize: '0.74rem' }}>
                          <div style={{ fontWeight: 700, color: 'var(--navy)' }}>{d.day}</div>
                          <div>Screen Time: {d.screenTime} hrs</div>
                          <div>Eye Dryness: {d.eyeDry}/10</div>
                        </div>
                      )
                    }} />
                    <Scatter data={DAILY_DATA} fill="#8B5CF6" />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                Positive correlation: days with higher screen time (&gt;8.5 hrs) coincide with elevated eye dryness scores (&gt;7.0).
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
                Session Duration vs Physical Symptoms
              </h3>
              <div style={{ display: 'grid', gap: 6, marginTop: 10 }}>
                {SESSION_VS_SYMPTOMS.map(s => (
                  <div key={s.duration} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 90, fontSize: '0.72rem', fontWeight: 600, color: 'var(--navy)', flexShrink: 0 }}>{s.duration}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                        <span style={{ fontSize: '0.62rem', width: 55, color: 'var(--text-secondary)' }}>Eye Dry</span>
                        <div style={{ flex: 1, height: 8, borderRadius: 4, background: '#E2E8F0', overflow: 'hidden' }}>
                          <div style={{ width: `${(s.eyeDry / 10) * 100}%`, height: '100%', borderRadius: 4, background: s.eyeDry > 5 ? '#EF4444' : '#F59E0B', transition: 'width .5s' }} />
                        </div>
                        <span style={{ fontSize: '0.68rem', fontWeight: 700, color: s.eyeDry > 5 ? 'var(--red)' : 'var(--amber)', width: 28, textAlign: 'right' }}>{s.eyeDry}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: '0.62rem', width: 55, color: 'var(--text-secondary)' }}>Neck</span>
                        <div style={{ flex: 1, height: 8, borderRadius: 4, background: '#E2E8F0', overflow: 'hidden' }}>
                          <div style={{ width: `${(s.neckPain / 10) * 100}%`, height: '100%', borderRadius: 4, background: s.neckPain > 5 ? '#EF4444' : '#F59E0B', transition: 'width .5s' }} />
                        </div>
                        <span style={{ fontSize: '0.68rem', fontWeight: 700, color: s.neckPain > 5 ? 'var(--red)' : 'var(--amber)', width: 28, textAlign: 'right' }}>{s.neckPain}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 8 }}>
                Eye dryness jumps from 2.4 (short sessions) to 8.4 (long sessions) — a 251% increase. Neck pain follows the same pattern: 2.0 → 7.0.
              </p>
            </div>
          </div>
        </>
      )}

      {showSection('social') && (
        <>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: 8 }}>
            Social &amp; Emotional Landscape
          </div>

          <div className="grid-2" style={{ gap: 10, marginBottom: 14 }}>
            <div className="card">
              <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
                AI Social Behavior Prevalence
              </h3>
              <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
                {SOCIAL_BEHAVIOR.map(s => (
                  <div key={s.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--navy)' }}>{s.label}</span>
                      <span style={{ fontSize: '0.74rem', fontWeight: 700, color: s.risk === 'critical' ? 'var(--red)' : s.risk === 'high' ? 'var(--amber)' : 'var(--text-secondary)' }}>{s.pct}%</span>
                    </div>
                    <div style={{ height: 10, borderRadius: 5, background: '#E2E8F0', overflow: 'hidden' }}>
                      <div style={{ width: `${s.pct}%`, height: '100%', borderRadius: 5, background: s.risk === 'critical' ? 'var(--red)' : s.risk === 'high' ? 'var(--amber)' : 'var(--accent)', transition: 'width .5s' }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                <div className="card" style={{ padding: '8px 10px', background: '#FFF7ED', border: '1px solid #FBBF24' }}>
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--amber)' }}>1.74</div>
                  <div style={{ fontSize: '0.62rem', color: 'var(--text-secondary)' }}>Avg mood check-ins/day</div>
                </div>
                <div className="card" style={{ padding: '8px 10px', background: '#FEF2F2', border: '1px solid #F87171' }}>
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--red)' }}>1.17</div>
                  <div style={{ fontSize: '0.62rem', color: 'var(--text-secondary)' }}>Avg emotional support reqs/day</div>
                </div>
              </div>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                13% of student-days involve sharing PII with AI — a data privacy concern. 28.6% consult AI on serious life topics including mental health.
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
                Behavioral Profile by Reliance Type
              </h3>
              <div style={{ width: '100%', height: 220, minHeight: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={RADAR_DATA}>
                    <PolarGrid stroke="#E2E8F0" />
                    <PolarAngleAxis dataKey="axis" tick={{ fontSize: 9, fill: '#64748B' }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 8 }} />
                    <Radar name="Over-Reliant" dataKey="over" stroke="#EF4444" fill="#EF4444" fillOpacity={0.15} strokeWidth={2} />
                    <Radar name="Appropriate" dataKey="appropriate" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1} strokeWidth={2} />
                    <Radar name="Under-Reliant" dataKey="under" stroke="#10B981" fill="#10B981" fillOpacity={0.1} strokeWidth={2} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 4 }}>
                {[
                  { label: 'Over-Reliant', color: '#EF4444' },
                  { label: 'Appropriate', color: '#3B82F6' },
                  { label: 'Under-Reliant', color: '#10B981' },
                ].map(l => (
                  <span key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: l.color, flexShrink: 0 }} />
                    {l.label}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                Over-reliant students show lowest verification (36%), highest serious topic engagement (33%), and lowest confidence without AI (67%).
              </p>
            </div>
          </div>
        </>
      )}

      <div className="card" style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--navy)' }}>
            Top At-Risk Students (Risk &gt; 70)
          </h3>
          <span className="badge badge-red">{AT_RISK_STUDENTS.length} flagged</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student</th><th>Grade</th><th>Reliance</th><th>Risk Score</th><th>Verify %</th><th>Last Session</th>
              </tr>
            </thead>
            <tbody>
              {AT_RISK_STUDENTS.map(s => (
                <tr key={s.name} className="row-danger">
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td>{s.grade}</td>
                  <td><span className="badge badge-red">{s.reliance}</span></td>
                  <td><span style={{ fontWeight: 700, color: 'var(--red)' }}>{s.risk}</span></td>
                  <td><span style={{ color: s.verify < 30 ? 'var(--red)' : 'var(--amber)' }}>{s.verify}%</span></td>
                  <td style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>{s.lastSession}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 6 }}>
          These 7 students (from Educator Console roster) have risk scores above the 70-point intervention threshold. All are categorized as over-reliant with verification rates below 35%.
        </p>
      </div>

      <div className="card" style={{ background: '#F0F7FF', border: '1.5px solid var(--accent)', marginBottom: 14 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ fontSize: '1.1rem' }}>📋</span>
          <div>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>Key Insights &amp; Academic References</h3>
            <ul style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.9, paddingLeft: 16, margin: 0 }}>
              <li><strong>Sustained high engagement:</strong> 14,119 daily AI prompts (35/student) — 64% of teens use AI chatbots daily <em>(Pew Research, 2025)</em></li>
              <li><strong>Excessive screen time:</strong> 8.6 hrs/day average — exceeds the 5-hour risk threshold for physical strain <em>(Almutairi et al., 2024)</em></li>
              <li><strong>Below-benchmark verification:</strong> 56% overall, dropping to 40.4% on complex tasks — below the 60% safety benchmark <em>(Zhang et al., 2024)</em></li>
              <li><strong>Physical health strain:</strong> Eye dryness 7.1/10 — above the 5/10 clinical concern threshold; sessions &gt;180 min show 251% increase <em>(Rajani et al., 2022)</em></li>
              <li><strong>Privacy risk:</strong> 13% of student-days involve sharing PII with AI — a significant data safety concern for minors</li>
              <li><strong>Over-reliant profile:</strong> 12.4% of students are over-reliant with lowest verification (36%) and highest harmful exposure (15%)</li>
              <li><strong>Intervention urgency:</strong> 152 students (38%) exceed the 70-point risk threshold — warranting immediate educator attention</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card" style={{ background: 'var(--navy)', color: '#fff', textAlign: 'center', padding: '16px 20px' }}>
        <h3 style={{ fontSize: '0.88rem', fontWeight: 800, marginBottom: 4 }}>Why This Matters</h3>
        <p style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,.7)', maxWidth: 520, margin: '0 auto' }}>
          This data drives the TO-BE intervention system. The platform uses these patterns to trigger real-time nudges, personalize AI literacy training, and empower educators to intervene before cognitive dependency and physical strain become entrenched.
        </p>
      </div>

      <div className="footer-stamp">
        AS-IS Analysis · Week 7 · 400 Students · Eastbrook AI Analytics Platform · Dr. Tatiana Cardona · SLU MIF 2026
      </div>
    </div>
  )
}
