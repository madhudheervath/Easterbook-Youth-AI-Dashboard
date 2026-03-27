import { useState, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'

export default function ProtoLayout({ children }: { children: ReactNode }) {
  const [helpOpen, setHelpOpen] = useState(false)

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
          <NavLink to="/pipeline" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Data Pipeline</NavLink>
          <NavLink to="/matrix" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>RACI Matrix</NavLink>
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
                <h3>Student Logs a Session</h3>
                <p>Navigate to the Student Portal and fill out the session log form. The system instantly calculates a risk score based on duration, prompt count, and verification behavior.</p>
              </div>
            </div>
            <div className="help-step">
              <div className="help-step-num">2</div>
              <div className="help-step-text">
                <h3>Educator Sees Alerts</h3>
                <p>The Educator Console shows a real-time roster of students with color-coded risk levels. High-risk students (score &gt; 70) are flagged red for immediate attention.</p>
              </div>
            </div>
            <div className="help-step">
              <div className="help-step-num">3</div>
              <div className="help-step-text">
                <h3>Intervention is Sent</h3>
                <p>Educators select an intervention template (Verification Reminder, Break Suggestion, or Counsellor Flag) and send it directly to the student's profile. The system records the action.</p>
              </div>
            </div>
            <div className="help-step">
              <div className="help-step-num">4</div>
              <div className="help-step-text">
                <h3>Data Pipeline</h3>
                <p>Visit the Data Pipeline page to see how data flows from session log through risk scoring, aggregation, alerting, and intervention recording — the full system architecture in action.</p>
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
