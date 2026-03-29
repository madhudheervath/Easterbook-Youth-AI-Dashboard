import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface Student {
  id: number; name: string; grade: string; reliance: string
  riskScore: number; lastSession: string; verificationRate: number
  nudged: boolean
}

const MOCK_STUDENTS: Student[] = [
  { id: 1, name: 'Aiden M.', grade: '8th', reliance: 'Over', riskScore: 82, lastSession: '25 min ago', verificationRate: 32, nudged: false },
  { id: 2, name: 'Sofia R.', grade: '7th', reliance: 'Appropriate', riskScore: 41, lastSession: '1 hr ago', verificationRate: 78, nudged: false },
  { id: 3, name: 'Jayden K.', grade: '8th', reliance: 'Over', riskScore: 91, lastSession: '10 min ago', verificationRate: 18, nudged: false },
  { id: 4, name: 'Mia L.', grade: '7th', reliance: 'Under', riskScore: 22, lastSession: '3 hrs ago', verificationRate: 89, nudged: false },
  { id: 5, name: 'Ethan W.', grade: '8th', reliance: 'Over', riskScore: 76, lastSession: '40 min ago', verificationRate: 29, nudged: false },
  { id: 6, name: 'Isabella P.', grade: '7th', reliance: 'Appropriate', riskScore: 55, lastSession: '2 hrs ago', verificationRate: 62, nudged: false },
  { id: 7, name: 'Liam D.', grade: '8th', reliance: 'Over', riskScore: 88, lastSession: '5 min ago', verificationRate: 21, nudged: false },
  { id: 8, name: 'Ava T.', grade: '7th', reliance: 'Appropriate', riskScore: 38, lastSession: '4 hrs ago', verificationRate: 71, nudged: false },
  { id: 9, name: 'Noah J.', grade: '8th', reliance: 'Over', riskScore: 73, lastSession: '30 min ago', verificationRate: 35, nudged: false },
  { id: 10, name: 'Emma S.', grade: '7th', reliance: 'Under', riskScore: 19, lastSession: '6 hrs ago', verificationRate: 92, nudged: false },
  { id: 11, name: 'Lucas B.', grade: '8th', reliance: 'Appropriate', riskScore: 48, lastSession: '1.5 hrs ago', verificationRate: 58, nudged: false },
  { id: 12, name: 'Olivia H.', grade: '7th', reliance: 'Over', riskScore: 79, lastSession: '20 min ago', verificationRate: 27, nudged: false },
  { id: 13, name: 'Mason G.', grade: '8th', reliance: 'Appropriate', riskScore: 44, lastSession: '2.5 hrs ago', verificationRate: 65, nudged: false },
  { id: 14, name: 'Charlotte F.', grade: '7th', reliance: 'Under', riskScore: 15, lastSession: '8 hrs ago', verificationRate: 94, nudged: false },
  { id: 15, name: 'James N.', grade: '8th', reliance: 'Over', riskScore: 85, lastSession: '15 min ago', verificationRate: 24, nudged: false },
]

const TREND_DATA = [
  { day: 'Mon', risk: 52 }, { day: 'Tue', risk: 58 }, { day: 'Wed', risk: 61 },
  { day: 'Thu', risk: 55 }, { day: 'Fri', risk: 67 }, { day: 'Sat', risk: 48 }, { day: 'Sun', risk: 59 },
]

const NUDGE_TEMPLATES = [
  { id: 'verify', label: '✓ Verification Reminder', msg: 'Please remember to cross-check AI-generated content before submitting your assignment. Independent verification strengthens your work.' },
  { id: 'break', label: '⏸ Break Suggestion', msg: 'You\'ve been in an AI session for an extended time. Consider taking a 10-minute break to rest your eyes and refocus.' },
  { id: 'flag', label: '🚩 Flag for Counsellor', msg: 'This student\'s usage pattern has been flagged for counsellor review due to sustained high-risk scores.' },
]

export default function Educator() {
  const [students, setStudents] = useState(MOCK_STUDENTS)
  const [modalStudent, setModalStudent] = useState<Student | null>(null)
  const [selectedNudge, setSelectedNudge] = useState('')
  const [toast, setToast] = useState('')

  const avgRisk = Math.round(students.reduce((a, s) => a + s.riskScore, 0) / students.length)
  const atRiskCount = students.filter(s => s.riskScore > 70).length
  const avgVerify = Math.round(students.reduce((a, s) => a + s.verificationRate, 0) / students.length)

  const sendNudge = () => {
    if (!modalStudent || !selectedNudge) return
    setStudents(prev => prev.map(s => s.id === modalStudent.id ? { ...s, nudged: true } : s))
    const template = NUDGE_TEMPLATES.find(t => t.id === selectedNudge)
    setToast(`Nudge sent to ${modalStudent.name}: "${template?.label}"`)
    setModalStudent(null)
    setSelectedNudge('')
    setTimeout(() => setToast(''), 3500)
  }

  return (
    <div>
      <h1 className="section-title">👩‍🏫 Educator Console</h1>
      <p className="section-sub">Monitor student AI usage in real time. Identify at-risk students and send targeted interventions.</p>

      <div className="grid-3" style={{ marginBottom: 16, gap: 12 }}>
        <div className="card kpi-tile">
          <div className="kpi-val" style={{ color: avgRisk > 55 ? 'var(--red)' : 'var(--amber)' }}>{avgRisk}</div>
          <div className="kpi-label">Avg Class Risk Score</div>
        </div>
        <div className="card kpi-tile">
          <div className="kpi-val" style={{ color: 'var(--red)' }}>{atRiskCount}</div>
          <div className="kpi-label">Students at Risk (&gt;70)</div>
        </div>
        <div className="card kpi-tile">
          <div className="kpi-val" style={{ color: avgVerify < 60 ? 'var(--amber)' : 'var(--green)' }}>{avgVerify}%</div>
          <div className="kpi-label">Avg Verification Rate</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 10 }}>7-Day Class Risk Trend</h3>
        <div style={{ width: '100%', height: 180, minHeight: 180 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={TREND_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} />
              <Tooltip />
              <Line type="monotone" dataKey="risk" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4, fill: '#3B82F6' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--navy)' }}>Student Roster</h3>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{students.length} students</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student</th><th>Grade</th><th>Reliance</th><th>Risk Score</th>
                <th>Last Session</th><th>Verification</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id} className={s.riskScore > 70 ? 'row-danger' : ''}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td>{s.grade}</td>
                  <td>
                    <span className={`badge ${s.reliance === 'Over' ? 'badge-red' : s.reliance === 'Under' ? 'badge-green' : 'badge-blue'}`}>
                      {s.reliance}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: s.riskScore > 70 ? 'var(--red)' : s.riskScore > 40 ? 'var(--amber)' : 'var(--green)' }}>
                      {s.riskScore}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{s.lastSession}</td>
                  <td>{s.verificationRate}%</td>
                  <td>
                    {s.nudged ? (
                      <span className="badge badge-green">Nudged ✓</span>
                    ) : (
                      <button className="btn btn-sm btn-outline" onClick={() => { setModalStudent(s); setSelectedNudge('') }}>
                        Send Nudge
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalStudent && (
        <div className="modal-overlay" onClick={() => setModalStudent(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Send Intervention to {modalStudent.name}</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
              Risk Score: <strong style={{ color: 'var(--red)' }}>{modalStudent.riskScore}</strong> &middot; Verification: {modalStudent.verificationRate}%
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
              {NUDGE_TEMPLATES.map(t => (
                <div key={t.id} onClick={() => setSelectedNudge(t.id)} style={{
                  padding: '12px 16px', borderRadius: 10, cursor: 'pointer',
                  border: `2px solid ${selectedNudge === t.id ? 'var(--accent)' : 'var(--border)'}`,
                  background: selectedNudge === t.id ? '#EFF6FF' : '#fff',
                  transition: 'all .2s',
                }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 4 }}>{t.label}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{t.msg}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn btn-outline btn-sm" onClick={() => setModalStudent(null)}>Cancel</button>
              <button className="btn btn-primary btn-sm" onClick={sendNudge} disabled={!selectedNudge}>Confirm &amp; Send</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
