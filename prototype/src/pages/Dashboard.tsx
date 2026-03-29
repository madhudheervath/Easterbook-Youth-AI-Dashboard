import { useState } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, ScatterChart, Scatter, ZAxis,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar,
} from 'recharts'
import {
  ROSTER, HERO_STATS, DAILY_TOTALS, VERIFY_BY_COMPLEXITY, RELIANCE_DIST,
  SESSION_VS_SYMPTOMS, SOCIAL_BEHAVIOR, RADAR_DATA, SUBJECT_RISK,
  AT_RISK_THRESHOLD, riskColor,
} from '../data/shared'

const AT_RISK_STUDENTS = ROSTER
  .filter(s => s.riskScore > AT_RISK_THRESHOLD)
  .sort((a, b) => b.riskScore - a.riskScore)

const ALL_STUDENTS_SORTED = [...ROSTER].sort((a, b) => b.riskScore - a.riskScore)

const RISK_TREND = DAILY_TOTALS.map(d => ({
  label: d.label,
  atRisk: Math.round(152 + (d.day - 8) * 1.4 + (d.avgVerification < 56 ? 3 : -1)),
  avgRisk: Math.round(58 + (d.day - 8) * 0.3 + (d.avgVerification < 56 ? 2 : -1)),
}))

const SESSION_DIST = [
  { range: '<30 min', count: 85, pct: 21 },
  { range: '30–60 min', count: 120, pct: 30 },
  { range: '60–120 min', count: 130, pct: 33 },
  { range: '120–180 min', count: 45, pct: 11 },
  { range: '>180 min', count: 20, pct: 5 },
]

type Focus = 'all' | 'cognitive' | 'physical' | 'social'
type TimeRange = 'week1' | 'week2' | 'all'

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState<TimeRange>('all')
  const [focus, setFocus] = useState<Focus>('all')

  const filtered = timeRange === 'week1' ? DAILY_TOTALS.slice(0, 7)
    : timeRange === 'week2' ? DAILY_TOTALS.slice(7) : DAILY_TOTALS
  const filteredRisk = timeRange === 'week1' ? RISK_TREND.slice(0, 7)
    : timeRange === 'week2' ? RISK_TREND.slice(7) : RISK_TREND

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
          { label: 'Daily AI Prompts', val: HERO_STATS.totalDailyPrompts.toLocaleString(), color: 'var(--accent)', cite: 'Peer baseline: 64% daily chatbot users · Pew 2025' },
          { label: 'Avg Screen Time', val: `${HERO_STATS.avgScreenTime} hrs`, color: 'var(--amber)', cite: 'Risk threshold: >5 hrs/day · Almutairi et al. 2024' },
          { label: 'Verification Rate', val: `${HERO_STATS.avgVerificationRate}%`, color: 'var(--red)', cite: 'Benchmark concern: <60% · Zhang et al. 2024' },
          { label: 'Eye Dryness', val: `${HERO_STATS.avgEyeDryness} / 10`, color: '#8B5CF6', cite: 'Clinical concern: >5/10 · Rajani et al. 2022' },
          { label: 'Students at Risk', val: '152', color: 'var(--red)', cite: '38% of cohort (score > 70) · School-wide' },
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
                    <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis domain={[13000, 15000]} tick={{ fontSize: 10, fill: '#64748B' }} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                    <Tooltip formatter={(v) => Number(v).toLocaleString()} />
                    <Area type="monotone" dataKey="totalPrompts" stroke="#8B5CF6" fill="#EDE9FE" strokeWidth={2} name="Total Prompts" />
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
                Risk Score Trend (Daily)
              </h3>
              <div style={{ width: '100%', height: 200, minHeight: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={filteredRisk}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis domain={[40, 70]} tick={{ fontSize: 10, fill: '#64748B' }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="avgRisk" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 3, fill: '#EF4444' }} name="Avg Risk Score" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                Average risk score across the cohort trends slightly upward over 15 days, reflecting cumulative over-reliance without intervention.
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
                          <div style={{ fontWeight: 700, color: 'var(--navy)' }}>{d.label}</div>
                          <div>Screen Time: {d.screenTime} hrs</div>
                          <div>Eye Dryness: {d.eyeDry}/10</div>
                        </div>
                      )
                    }} />
                    <Scatter data={DAILY_TOTALS} fill="#8B5CF6" />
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

          <div className="grid-2" style={{ gap: 10, marginBottom: 14 }}>
            <div className="card">
              <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
                Session Duration Distribution
              </h3>
              <div style={{ width: '100%', height: 200, minHeight: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SESSION_DIST} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis type="number" tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis dataKey="range" type="category" width={80} tick={{ fontSize: 10, fill: '#64748B' }} />
                    <Tooltip formatter={(v, name) => name === 'count' ? `${v} students` : `${v}%`} />
                    <Bar dataKey="count" fill="#8B5CF6" radius={[0, 4, 4, 0]} name="count" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                33% of sessions last 60–120 min. 16% exceed 2 hours — the high-risk group where physical symptoms spike most severely.
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
                Subject-Area Risk Levels
              </h3>
              <div style={{ width: '100%', height: 200, minHeight: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SUBJECT_RISK} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis dataKey="subject" type="category" width={90} tick={{ fontSize: 10, fill: '#64748B' }} />
                    <Tooltip formatter={(v) => `${v}`} />
                    <Bar dataKey="risk" radius={[0, 4, 4, 0]} name="Avg Risk Score">
                      {SUBJECT_RISK.map(e => (
                        <Cell key={e.subject} fill={e.risk > 65 ? '#EF4444' : e.risk > 45 ? '#F59E0B' : '#10B981'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                Science (72) and ELA (68) have the highest average risk — open-ended subjects where AI usage and over-reliance are most pronounced.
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
            Student Roster — Risk Overview
          </h3>
          <span className="badge badge-red">{AT_RISK_STUDENTS.length} at-risk (score &gt; {AT_RISK_THRESHOLD})</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student</th><th>Grade</th><th>Reliance</th><th>Risk Score</th><th>Verify %</th><th>Last Session</th>
              </tr>
            </thead>
            <tbody>
              {ALL_STUDENTS_SORTED.map(s => (
                <tr key={s.id} className={s.riskScore > AT_RISK_THRESHOLD ? 'row-danger' : ''}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td>{s.grade}</td>
                  <td>
                    <span className={`badge ${s.reliance === 'Over' ? 'badge-red' : s.reliance === 'Under' ? 'badge-green' : 'badge-blue'}`}>
                      {s.reliance}
                    </span>
                  </td>
                  <td><span style={{ fontWeight: 700, color: riskColor(s.riskScore) }}>{s.riskScore}</span></td>
                  <td><span style={{ color: s.verificationRate < 30 ? 'var(--red)' : s.verificationRate < 60 ? 'var(--amber)' : 'var(--green)' }}>{s.verificationRate}%</span></td>
                  <td style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>{s.lastSession}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 6 }}>
          Same 15-student roster as the Educator Console. {AT_RISK_STUDENTS.length} students (highlighted) have risk scores above the {AT_RISK_THRESHOLD}-point intervention threshold. School-wide, 152 of 400 students (38%) exceed this threshold.
        </p>
      </div>

      <div className="card" style={{ background: '#F0F7FF', border: '1.5px solid var(--accent)', marginBottom: 14 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ fontSize: '1.1rem' }}>📋</span>
          <div>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>Key Insights &amp; Academic References</h3>
            <ul style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.9, paddingLeft: 16, margin: 0 }}>
              <li><strong>AI Saturation:</strong> 14,119 daily prompts (35/student) — 64% of teens already use chatbots daily (Pew Research, 2025)</li>
              <li><strong>Verification Gap:</strong> {HERO_STATS.avgVerificationRate}% overall, dropping to 40% on complex tasks — below the 60% benchmark (Zhang et al., 2024)</li>
              <li><strong>Physical Toll:</strong> {HERO_STATS.avgScreenTime} hrs screen time drives eye dryness of {HERO_STATS.avgEyeDryness}/10 — clinical concern is &gt;5 (Rajani et al., 2022)</li>
              <li><strong>Over-Reliance:</strong> 12.4% (≈50 students) show over-reliant patterns — these students have 36% verification vs 58% for appropriate users</li>
              <li><strong>Privacy Risk:</strong> 13% of student-days involve PII disclosure to AI — an emerging data governance concern</li>
              <li><strong>High-Risk Subjects:</strong> Science (72) and ELA (68) show highest avg risk — open-ended subjects drive more AI dependency</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-stamp">
        Eastbrook Youth AI Well-Being Initiative &middot; Dr. Tatiana Cardona &middot; Saint Louis University MIF 2026
      </div>
    </div>
  )
}
