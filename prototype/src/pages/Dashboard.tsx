import { useState } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, ScatterChart, Scatter, ZAxis,
} from 'recharts'

const DAILY_RISK = [
  { day: 'D1', risk: 42, prompts: 310 }, { day: 'D2', risk: 45, prompts: 340 },
  { day: 'D3', risk: 51, prompts: 420 }, { day: 'D4', risk: 48, prompts: 380 },
  { day: 'D5', risk: 56, prompts: 490 }, { day: 'D6', risk: 52, prompts: 445 },
  { day: 'D7', risk: 59, prompts: 520 }, { day: 'D8', risk: 54, prompts: 470 },
  { day: 'D9', risk: 63, prompts: 580 }, { day: 'D10', risk: 58, prompts: 530 },
  { day: 'D11', risk: 65, prompts: 610 }, { day: 'D12', risk: 61, prompts: 570 },
  { day: 'D13', risk: 68, prompts: 650 }, { day: 'D14', risk: 64, prompts: 620 },
  { day: 'D15', risk: 71, prompts: 700 },
]

const RELIANCE_DIST = [
  { name: 'Over-Reliant', value: 38, color: '#EF4444' },
  { name: 'Appropriate', value: 42, color: '#3B82F6' },
  { name: 'Under-Reliant', value: 20, color: '#10B981' },
]

const VERIFICATION_TREND = [
  { day: 'D1', rate: 62 }, { day: 'D3', rate: 58 }, { day: 'D5', rate: 54 },
  { day: 'D7', rate: 51 }, { day: 'D9', rate: 47 }, { day: 'D11', rate: 43 },
  { day: 'D13', rate: 39 }, { day: 'D15', rate: 35 },
]

const SCREEN_TIME = [
  { day: 'D1', hours: 6.2 }, { day: 'D3', hours: 7.1 }, { day: 'D5', hours: 7.8 },
  { day: 'D7', hours: 8.2 }, { day: 'D9', hours: 8.5 }, { day: 'D11', hours: 8.9 },
  { day: 'D13', hours: 9.2 }, { day: 'D15', hours: 8.6 },
]

const SUBJECT_RISK = [
  { subject: 'Math', risk: 45, sessions: 120, size: 120 },
  { subject: 'ELA', risk: 68, sessions: 95, size: 95 },
  { subject: 'Science', risk: 72, sessions: 140, size: 140 },
  { subject: 'Social Studies', risk: 52, sessions: 80, size: 80 },
  { subject: 'CS', risk: 61, sessions: 110, size: 110 },
  { subject: 'Art', risk: 35, sessions: 55, size: 55 },
]

const TOP_RISK_STUDENTS = [
  { name: 'Jayden K.', grade: '8th', risk: 91, prompts: 68, verify: 18, trend: '↑' },
  { name: 'Liam D.', grade: '8th', risk: 88, prompts: 55, verify: 21, trend: '↑' },
  { name: 'James N.', grade: '8th', risk: 85, prompts: 62, verify: 24, trend: '→' },
  { name: 'Aiden M.', grade: '8th', risk: 82, prompts: 48, verify: 32, trend: '↑' },
  { name: 'Olivia H.', grade: '7th', risk: 79, prompts: 44, verify: 27, trend: '↓' },
  { name: 'Ethan W.', grade: '8th', risk: 76, prompts: 41, verify: 29, trend: '→' },
  { name: 'Noah J.', grade: '8th', risk: 73, prompts: 38, verify: 35, trend: '↓' },
]

function riskColor(r: number) {
  if (r <= 35) return 'var(--green)'
  if (r <= 65) return 'var(--amber)'
  return 'var(--red)'
}

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState<'week1' | 'week2' | 'all'>('all')

  const filteredDaily = timeRange === 'week1' ? DAILY_RISK.slice(0, 7)
    : timeRange === 'week2' ? DAILY_RISK.slice(7) : DAILY_RISK

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
        <div>
          <h1 className="section-title">📊 Analytics Dashboard</h1>
          <p className="section-sub" style={{ marginBottom: 0 }}>
            Real-time monitoring of AI usage patterns across 400 students — Week 7, Days 1–15.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {[
            { key: 'week1' as const, label: 'D1–D7' },
            { key: 'week2' as const, label: 'D8–D15' },
            { key: 'all' as const, label: 'All Days' },
          ].map(t => (
            <button
              key={t.key}
              className={`btn btn-sm ${timeRange === t.key ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setTimeRange(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        {[
          { label: 'Total Daily Prompts', val: '14,119', color: 'var(--accent)', sub: 'across all students' },
          { label: 'Avg Screen Time', val: '8.6 hrs', color: 'var(--amber)', sub: 'per student per day' },
          { label: 'Verification Rate', val: '35%', color: 'var(--red)', sub: 'of outputs fact-checked' },
          { label: 'Students at Risk', val: '152', color: 'var(--red)', sub: 'risk score > 70' },
        ].map(k => (
          <div key={k.label} className="card kpi-tile">
            <div className="kpi-val" style={{ color: k.color }}>{k.val}</div>
            <div className="kpi-label">{k.label}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: 2 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
        <div className="card">
          <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>
            Daily Class Risk Score Trend
          </h3>
          <div style={{ width: '100%', height: 200, minHeight: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={filteredDaily}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip />
                <Line type="monotone" dataKey="risk" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 3, fill: '#EF4444' }} name="Risk Score" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 6 }}>
            Risk scores trending upward — average increased from 42 to 71 over 15 days.
          </p>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>
            AI Reliance Distribution
          </h3>
          <div style={{ width: '100%', height: 200, minHeight: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={RELIANCE_DIST} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}%`}>
                  {RELIANCE_DIST.map(e => (
                    <Cell key={e.name} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 6 }}>
            38% of students show over-reliance patterns — highest in Science and ELA subjects.
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
        <div className="card">
          <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>
            Verification Rate Decline
          </h3>
          <div style={{ width: '100%', height: 180, minHeight: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={VERIFICATION_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip />
                <Area type="monotone" dataKey="rate" stroke="#F59E0B" fill="#FEF3C7" strokeWidth={2} name="Verification %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 6 }}>
            Verification rate dropped from 62% to 35% — students are fact-checking less over time.
          </p>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>
            Average Daily Screen Time
          </h3>
          <div style={{ width: '100%', height: 180, minHeight: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SCREEN_TIME}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis domain={[0, 12]} tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip />
                <Area type="monotone" dataKey="hours" stroke="#3B82F6" fill="#DBEAFE" strokeWidth={2} name="Hours" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 6 }}>
            Screen time peaked at 9.2 hrs on Day 13 — well above the recommended 6-hour threshold.
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
        <div className="card">
          <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>
            Risk by Subject Area
          </h3>
          <div style={{ width: '100%', height: 200, minHeight: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="sessions" name="Sessions" tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'Sessions', position: 'bottom', fontSize: 10, fill: '#94A3B8' }} />
                <YAxis dataKey="risk" name="Risk" domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} label={{ value: 'Risk', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#94A3B8' }} />
                <ZAxis dataKey="size" range={[60, 300]} />
                <Tooltip content={({ payload }) => {
                  if (!payload?.length) return null
                  const d = payload[0].payload
                  return (
                    <div style={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 8, padding: '8px 12px', fontSize: '0.78rem' }}>
                      <div style={{ fontWeight: 700, color: 'var(--navy)' }}>{d.subject}</div>
                      <div>Risk: <strong style={{ color: riskColor(d.risk) }}>{d.risk}</strong></div>
                      <div>Sessions: {d.sessions}</div>
                    </div>
                  )
                }} />
                <Scatter data={SUBJECT_RISK} fill="#3B82F6" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 6 }}>
            Science (risk 72) and ELA (risk 68) show highest risk — both involve heavy AI-assisted research and writing.
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy)' }}>
              Top At-Risk Students
            </h3>
            <span className="badge badge-red">{TOP_RISK_STUDENTS.length} flagged</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th><th>Risk</th><th>Prompts/Day</th><th>Verify %</th><th>Trend</th>
                </tr>
              </thead>
              <tbody>
                {TOP_RISK_STUDENTS.map(s => (
                  <tr key={s.name} className="row-danger">
                    <td>
                      <div style={{ fontWeight: 600 }}>{s.name}</div>
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>{s.grade}</div>
                    </td>
                    <td><span style={{ fontWeight: 700, color: 'var(--red)' }}>{s.risk}</span></td>
                    <td>{s.prompts}</td>
                    <td><span style={{ color: s.verify < 30 ? 'var(--red)' : 'var(--amber)' }}>{s.verify}%</span></td>
                    <td style={{ fontSize: '1rem' }}>{s.trend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>
          Daily AI Prompt Volume
        </h3>
        <div style={{ width: '100%', height: 160, minHeight: 160 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={filteredDaily}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip />
              <Area type="monotone" dataKey="prompts" stroke="#8B5CF6" fill="#EDE9FE" strokeWidth={2} name="Total Prompts" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 6 }}>
          Prompt volume grew from ~310/day to ~700/day over the observation period — a 126% increase suggesting growing AI dependency.
        </p>
      </div>

      <div className="card" style={{ background: '#FFF7ED', border: '1.5px solid var(--amber)' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ fontSize: '1.2rem' }}>📋</span>
          <div>
            <h3 style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>Key Findings Summary</h3>
            <ul style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: 16, margin: 0 }}>
              <li>Risk scores increased <strong>69%</strong> (42 → 71) over 15 days — intervention is urgent</li>
              <li>Verification rate dropped from <strong>62% to 35%</strong> — students are checking AI outputs less</li>
              <li><strong>38%</strong> of students classified as over-reliant on AI tools</li>
              <li>Screen time averaged <strong>8.6 hours/day</strong> — exceeding the 6-hour health threshold</li>
              <li>Science and ELA subjects show the highest risk due to AI-heavy research/writing tasks</li>
              <li><strong>152 students</strong> (38%) have risk scores above 70 — flagged for educator intervention</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-stamp">
        AS-IS Analysis Dashboard &middot; Week 7 &middot; Eastbrook AI Analytics Platform &middot; Dr. Tatiana Cardona
      </div>
    </div>
  )
}
