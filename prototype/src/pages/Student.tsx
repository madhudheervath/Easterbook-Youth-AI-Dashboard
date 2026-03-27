import { useState } from 'react'

interface Session {
  id: number
  subject: string
  taskType: string
  duration: number
  prompts: number
  verification: string
  risk: number
  time: string
}

function calcRisk(dur: number, prompts: number, verification: string): number {
  let score = dur * 0.35 + prompts * 0.8
  if (verification === 'no') score += 25
  else if (verification === 'partial') score += 12
  return Math.min(100, Math.max(0, Math.round(score)))
}

function riskColor(r: number) {
  if (r <= 35) return 'var(--green)'
  if (r <= 65) return 'var(--amber)'
  return 'var(--red)'
}

function riskLabel(r: number) {
  if (r <= 35) return 'Low'
  if (r <= 65) return 'Moderate'
  return 'High'
}

const SUBJECTS = ['Mathematics', 'English Language Arts', 'Science', 'Social Studies', 'Computer Science', 'Art & Design']
const TASK_TYPES = ['Research', 'Writing', 'Problem Solving', 'Other']

const INITIAL_SESSIONS: Session[] = [
  { id: 1, subject: 'Science', taskType: 'Research', duration: 85, prompts: 42, verification: 'no', risk: calcRisk(85, 42, 'no'), time: '2 hours ago' },
  { id: 2, subject: 'Mathematics', taskType: 'Problem Solving', duration: 35, prompts: 14, verification: 'yes', risk: calcRisk(35, 14, 'yes'), time: '5 hours ago' },
  { id: 3, subject: 'English Language Arts', taskType: 'Writing', duration: 110, prompts: 68, verification: 'partial', risk: calcRisk(110, 68, 'partial'), time: 'Yesterday' },
]

const TIPS = [
  'Try breaking your AI session into 25-minute intervals with 5-minute breaks to reduce eye strain.',
  'Before submitting, spend 3 minutes cross-checking the AI output with a second source.',
  'Your session duration is above average — consider summarizing what you learned so far before continuing.',
  'High prompt counts may indicate task uncertainty. Try outlining your approach before querying the AI.',
]

export default function Student() {
  const [subject, setSubject] = useState('')
  const [taskType, setTaskType] = useState('')
  const [duration, setDuration] = useState(30)
  const [prompts, setPrompts] = useState(10)
  const [verification, setVerification] = useState('')
  const [sessions, setSessions] = useState<Session[]>(INITIAL_SESSIONS)
  const [lastRisk, setLastRisk] = useState<number | null>(null)
  const [toast, setToast] = useState('')

  const handleSubmit = () => {
    if (!subject || !taskType || !verification) {
      setToast('Please fill in all fields')
      setTimeout(() => setToast(''), 2500)
      return
    }
    const risk = calcRisk(duration, prompts, verification)
    const newSession: Session = {
      id: Date.now(),
      subject, taskType, duration, prompts, verification, risk,
      time: 'Just now',
    }
    setSessions(prev => [newSession, ...prev])
    setLastRisk(risk)
    setSubject('')
    setTaskType('')
    setDuration(30)
    setPrompts(10)
    setVerification('')
    setToast('Session logged successfully!')
    setTimeout(() => setToast(''), 2500)
  }

  const avgRisk = sessions.length ? Math.round(sessions.reduce((a, s) => a + s.risk, 0) / sessions.length) : 0
  const avgDur = sessions.length ? Math.round(sessions.reduce((a, s) => a + s.duration, 0) / sessions.length) : 0

  return (
    <div>
      <h1 className="section-title">🎓 Student Portal</h1>
      <p className="section-sub">Log your AI interaction sessions. The system calculates a risk score to help you build healthier study habits.</p>

      <div className="grid-2" style={{ gap: 24, alignItems: 'start' }}>
        <div>
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 16 }}>Log New Session</h3>

            <div className="form-group">
              <label className="form-label">Subject</label>
              <select className="form-input" value={subject} onChange={e => setSubject(e.target.value)}>
                <option value="">Select subject...</option>
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Task Type</label>
              <div className="radio-group">
                {TASK_TYPES.map(t => (
                  <div key={t} className={`radio-opt ${taskType === t ? 'selected' : ''}`} onClick={() => setTaskType(t)}>
                    {t}
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Duration: {duration} min</label>
              <input type="range" min={5} max={120} value={duration} onChange={e => setDuration(+e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                <span>5 min</span><span>120 min</span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Prompts Sent</label>
              <input type="number" className="form-input" min={1} max={200} value={prompts}
                onChange={e => setPrompts(Math.max(1, +e.target.value))} />
            </div>

            <div className="form-group">
              <label className="form-label">Did you verify AI outputs?</label>
              <div className="toggle-group">
                {(['yes', 'partial', 'no'] as const).map(v => (
                  <div key={v} className={`toggle-opt ${verification === v ? `sel-${v}` : ''}`} onClick={() => setVerification(v)}>
                    {v === 'yes' ? '✓ Yes' : v === 'partial' ? '◐ Partial' : '✗ No'}
                  </div>
                ))}
              </div>
            </div>

            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleSubmit}>
              Submit Session Log
            </button>
          </div>

          {lastRisk !== null && (
            <div className="card" style={{ borderLeft: `4px solid ${riskColor(lastRisk)}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontWeight: 700, color: 'var(--navy)' }}>Session Risk Score</span>
                <span className={`badge ${lastRisk <= 35 ? 'badge-green' : lastRisk <= 65 ? 'badge-amber' : 'badge-red'}`}>
                  {riskLabel(lastRisk)}
                </span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: riskColor(lastRisk) }}>{lastRisk}/100</div>
              <div className="risk-meter">
                <div className="risk-meter-fill" style={{ width: `${lastRisk}%`, background: riskColor(lastRisk) }} />
              </div>
              {lastRisk > 60 && (
                <div style={{ marginTop: 12, padding: '10px 14px', background: '#FEF3C7', borderRadius: 8, fontSize: '0.82rem', color: '#92400E' }}>
                  💡 <strong>Tip:</strong> {TIPS[Math.floor(Math.random() * TIPS.length)]}
                </div>
              )}
            </div>
          )}
        </div>

        <div>
          <div className="grid-3" style={{ marginBottom: 20, gap: 12 }}>
            <div className="card kpi-tile">
              <div className="kpi-val" style={{ color: 'var(--accent)' }}>{sessions.length}</div>
              <div className="kpi-label">Sessions</div>
            </div>
            <div className="card kpi-tile">
              <div className="kpi-val" style={{ color: 'var(--amber)' }}>{avgDur}m</div>
              <div className="kpi-label">Avg Duration</div>
            </div>
            <div className="card kpi-tile">
              <div className="kpi-val" style={{ color: riskColor(avgRisk) }}>{avgRisk}</div>
              <div className="kpi-label">Avg Risk</div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>Recent Sessions</h3>
            <div style={{ maxHeight: 420, overflowY: 'auto' }}>
              {sessions.map(s => (
                <div key={s.id} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '12px 0', borderBottom: '1px solid var(--border)',
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{s.subject}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      {s.taskType} &middot; {s.duration}min &middot; {s.prompts} prompts &middot; {s.time}
                    </div>
                  </div>
                  <span className={`badge ${s.risk <= 35 ? 'badge-green' : s.risk <= 65 ? 'badge-amber' : 'badge-red'}`}>
                    {s.risk}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
