import { useState, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

function getRoleBadge(path: string): { label: string; color: string } {
  if (path.startsWith('/student')) return { label: 'Student', color: '#3B82F6' }
  if (path.startsWith('/educator')) return { label: 'Educator', color: '#10B981' }
  if (path.startsWith('/dashboard')) return { label: 'Analyst', color: '#8B5CF6' }
  if (path.startsWith('/pipeline')) return { label: 'Admin', color: '#F59E0B' }
  if (path.startsWith('/matrix')) return { label: 'Admin', color: '#F59E0B' }
  return { label: 'Visitor', color: '#94A3B8' }
}

export default function ProtoLayout({ children }: { children: ReactNode }) {
  const [helpOpen, setHelpOpen] = useState(false)
  const location = useLocation()
  const role = getRoleBadge(location.pathname)

  return (
    <>
      <nav className="nav">
        <div className="nav-logo">
          Eastbrook <span>AI Platform</span>
        </div>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
          <NavLink to="/student" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Student</NavLink>
          <NavLink to="/educator" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Educator</NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Dashboard</NavLink>
          <NavLink to="/pipeline" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Pipeline</NavLink>
          <NavLink to="/matrix" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>RACI Matrix</NavLink>
          <span style={{
            padding: '3px 10px', borderRadius: 12, fontSize: '0.72rem',
            fontWeight: 700, background: role.color, color: '#fff', marginLeft: 8,
            whiteSpace: 'nowrap',
          }}>
            {role.label}
          </span>
        </div>
      </nav>

      <main className="page">
        {children}
      </main>

      <button className="help-btn" onClick={() => setHelpOpen(true)} title="How to use this prototype">?</button>

      {helpOpen && (
        <div className="help-panel" onClick={() => setHelpOpen(false)}>
          <div className="help-content" onClick={e => e.stopPropagation()}>
            <h2>How This Prototype Works</h2>
            <div className="help-step">
              <div className="help-step-num">1</div>
              <div className="help-step-text">
                <h3>Student Logs a Session &amp; Learns</h3>
                <p>Navigate to the <strong>Student Portal</strong> which has two tabs: <strong>Session Logger</strong> and <strong>Training Program</strong>. In the Session Logger, fill out the form — select a subject, choose a task type, set duration and prompt count, then indicate whether you verified the AI output. The system instantly calculates a 0–100 risk score using the formula: <em>duration &times; 0.3 + prompts &times; 0.15 + verification penalty</em>. A colour-coded meter (green/amber/red) shows the result and context-aware educational lessons appear based on the session.</p>
                <div style={{ background: '#F0F4FA', borderRadius: 8, padding: '10px 14px', marginTop: 8, fontSize: '0.78rem', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                  <strong style={{ color: 'var(--navy)' }}>What you'll see:</strong> Session Logger tab with form, KPI tiles, risk scores, and contextual educational feedback. Training Program tab with 5 interactive modules covering automation bias, verification habits, session management, prompt writing, and AI as a learning partner — plus a certificate progress tracker.
                </div>
              </div>
            </div>
            <div className="help-step">
              <div className="help-step-num">2</div>
              <div className="help-step-text">
                <h3>Educator Monitors &amp; Intervenes</h3>
                <p>The <strong>Educator Console</strong> shows a real-time roster of 15 students with colour-coded risk levels. Rows with risk &gt; 70 are highlighted red. Three class-level KPI cards (Avg Risk, Students at Risk, Avg Verification Rate) sit at the top, alongside a 7-day trend chart tracking daily class risk.</p>
                <div style={{ background: '#F0F4FA', borderRadius: 8, padding: '10px 14px', marginTop: 8, fontSize: '0.78rem', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                  <strong style={{ color: 'var(--navy)' }}>What you'll see:</strong> A full student roster table with name, grade, reliance type, risk score, last session time, and verification rate. Each row has a "Send Nudge" button that opens a modal with three pre-written intervention templates — Verification Reminder, Break Suggestion, or Counsellor Flag. On confirm, a toast notification appears.
                </div>
              </div>
            </div>
            <div className="help-step">
              <div className="help-step-num">3</div>
              <div className="help-step-text">
                <h3>Analytics Dashboard</h3>
                <p>The <strong>Dashboard</strong> presents the AS-IS analysis from 12,000 student-day observations (400 students &times; 15 days). It covers three domains: <strong>Cognitive &amp; AI Usage</strong> (prompt volume, verification rates by complexity, reliance distribution), <strong>Physical Health</strong> (screen time vs eye dryness, session duration vs symptoms), and <strong>Social &amp; Emotional</strong> (PII sharing, social messaging, behavioral radar by reliance type).</p>
                <div style={{ background: '#F0F4FA', borderRadius: 8, padding: '10px 14px', marginTop: 8, fontSize: '0.78rem', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                  <strong style={{ color: 'var(--navy)' }}>What you'll see:</strong> Five KPI tiles with academic citations, 7 interactive charts across three focus areas, an at-risk student table, and a Key Insights panel with data-backed findings. Use the time-range toggle (D1–D7, D8–D15, All) and Focus filter (Cognitive, Physical, Social) to explore specific dimensions.
                </div>
              </div>
            </div>
            <div className="help-step">
              <div className="help-step-num">4</div>
              <div className="help-step-text">
                <h3>Data Pipeline &amp; Audit Trail</h3>
                <p>The <strong>Data Pipeline</strong> page visualises how data flows through the system: from raw student session log &rarr; risk scoring engine &rarr; analytics aggregation &rarr; educator alert &rarr; intervention recorded. Click "Run Demo" to watch it animate stage-by-stage, or step through manually.</p>
                <div style={{ background: '#F0F4FA', borderRadius: 8, padding: '10px 14px', marginTop: 8, fontSize: '0.78rem', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                  <strong style={{ color: 'var(--navy)' }}>What you'll see:</strong> Five connected pipeline nodes with icons. Each stage reveals a "Sample Data" panel showing realistic JSON — the actual data structure at that point in the pipeline. Green checkmarks mark completed stages; a blue glow marks the active stage.
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'right', marginTop: 16 }}>
              <button className="btn btn-primary" onClick={() => setHelpOpen(false)}>Got it</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
