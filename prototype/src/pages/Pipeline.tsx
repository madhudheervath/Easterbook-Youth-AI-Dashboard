import { useState, useEffect } from 'react'

const STAGES = [
  {
    icon: '📝', title: 'Student Session Log', desc: 'Raw interaction data captured when a student logs an AI session.',
    data: `{
  "student_id": "STU-0247",
  "subject": "Science",
  "task_type": "Research",
  "duration_min": 85,
  "prompts_sent": 42,
  "verified": false,
  "timestamp": "2026-03-27T14:32:00Z"
}`,
  },
  {
    icon: '⚙️', title: 'Risk Scoring Engine', desc: 'Deterministic algorithm computes a 0–100 risk score from session parameters.',
    data: `{
  "student_id": "STU-0247",
  "session_risk": 57,
  "risk_level": "MODERATE",
  "factors": {
    "duration_score": 25.5,
    "prompt_score": 6.3,
    "verification_penalty": 25,
    "total_raw": 56.8,
    "capped_at_100": 57
  },
  "formula": "duration*0.3 + prompts*0.15 + penalty",
  "threshold_exceeded": false
}`,
  },
  {
    icon: '📊', title: 'Analytics Aggregation', desc: 'Per-student and class-level metrics aggregated over rolling 7-day windows.',
    data: `{
  "student_id": "STU-0247",
  "period": "7-day rolling",
  "avg_risk_score": 71.4,
  "total_sessions": 12,
  "avg_duration_min": 72,
  "avg_prompts": 38,
  "verification_rate": 0.32,
  "trend": "increasing",
  "class_avg_risk": 57.2,
  "class_rank": "3 / 30"
}`,
  },
  {
    icon: '🔔', title: 'Educator Alert', desc: 'When a student crosses the risk threshold (>70), an alert is dispatched to their assigned educator.',
    data: `{
  "alert_id": "ALT-8831",
  "type": "HIGH_RISK_STUDENT",
  "student": "STU-0247 (Aiden M.)",
  "educator": "EDU-014 (Ms. Rodriguez)",
  "risk_score": 71.4,
  "trigger": "7-day avg > 70",
  "recommended_actions": [
    "Send verification reminder",
    "Schedule break suggestion",
    "Flag for counsellor review"
  ],
  "priority": "HIGH"
}`,
  },
  {
    icon: '✅', title: 'Intervention Recorded', desc: 'The educator\'s response is logged, creating a complete audit trail from detection to action.',
    data: `{
  "intervention_id": "INT-4420",
  "alert_ref": "ALT-8831",
  "student": "STU-0247",
  "educator": "EDU-014",
  "action_taken": "verification_reminder",
  "message": "Please cross-check AI outputs...",
  "sent_at": "2026-03-27T15:10:00Z",
  "student_acknowledged": true,
  "follow_up_scheduled": "2026-03-29",
  "outcome_status": "PENDING_REVIEW"
}`,
  },
]

export default function Pipeline() {
  const [activeIdx, setActiveIdx] = useState(-1)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    if (activeIdx >= STAGES.length - 1) { setRunning(false); return }
    const timer = setTimeout(() => setActiveIdx(prev => prev + 1), 1200)
    return () => clearTimeout(timer)
  }, [activeIdx, running])

  const runDemo = () => {
    setActiveIdx(0)
    setRunning(true)
  }

  const reset = () => {
    setActiveIdx(-1)
    setRunning(false)
  }

  const currentStage = activeIdx >= 0 ? STAGES[activeIdx] : null

  return (
    <div>
      <h1 className="section-title">⚙️ Data Integration Pipeline</h1>
      <p className="section-sub">
        See how student session data flows through the system — from raw log to educator intervention.
        This demonstrates the data integration logic of the proposed platform.
      </p>

      <div className="card" style={{ marginBottom: 24, textAlign: 'center', padding: '24px' }}>
        <div className="pipeline-stages" style={{ justifyContent: 'center', marginBottom: 20 }}>
          {STAGES.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start' }}>
              <div className={`pipeline-node ${i < activeIdx ? 'done' : i === activeIdx ? 'active' : ''}`}
                onClick={() => { setActiveIdx(i); setRunning(false) }} style={{ cursor: 'pointer' }}>
                <div className="pipeline-circle">{s.icon}</div>
                <div className="p-title">{s.title}</div>
                <div className="p-desc">{s.desc}</div>
              </div>
              {i < STAGES.length - 1 && <div className="pipeline-arrow">→</div>}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={runDemo} disabled={running}>
            {running ? 'Running...' : activeIdx >= 0 ? 'Restart Demo' : 'Run Demo'}
          </button>
          {activeIdx >= 0 && !running && (
            <button className="btn btn-outline" onClick={reset}>Reset</button>
          )}
        </div>
      </div>

      {currentStage && (
        <div className="card" style={{ borderLeft: '4px solid var(--accent)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span style={{ fontSize: '1.5rem' }}>{currentStage.icon}</span>
            <div>
              <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '1rem' }}>
                Stage {activeIdx + 1}: {currentStage.title}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{currentStage.desc}</div>
            </div>
            <span className="badge badge-blue" style={{ marginLeft: 'auto' }}>
              {activeIdx + 1} / {STAGES.length}
            </span>
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--navy)', marginBottom: 6 }}>Sample Data at This Stage:</div>
          <div className="data-panel">
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
              {currentStage.data}
            </pre>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            <button className="btn btn-outline btn-sm" disabled={activeIdx <= 0}
              onClick={() => { setActiveIdx(prev => prev - 1); setRunning(false) }}>← Previous</button>
            <button className="btn btn-primary btn-sm" disabled={activeIdx >= STAGES.length - 1}
              onClick={() => { setActiveIdx(prev => prev + 1); setRunning(false) }}>Next →</button>
          </div>
        </div>
      )}

      {!currentStage && (
        <div className="card" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px 24px' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: 8 }}>⬆️</p>
          <p style={{ fontWeight: 600 }}>Click "Run Demo" above or click any pipeline stage to see the data at each step.</p>
        </div>
      )}

      <div className="footer-stamp">
        Data Integration Logic &middot; Eastbrook AI Analytics Platform &middot; Week 7 Prototype
      </div>
    </div>
  )
}
