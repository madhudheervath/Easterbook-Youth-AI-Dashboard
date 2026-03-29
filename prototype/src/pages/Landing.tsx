import { Link } from 'react-router-dom'
import { HERO_STATS } from '../data/shared'

const FEATURES = [
  { icon: '📚', title: 'AI Literacy Training', desc: 'A 5-module training program that teaches students to use AI responsibly — from understanding automation bias to writing effective prompts.' },
  { icon: '📊', title: 'Proactive Monitoring', desc: 'Track AI prompt volume, session duration, and verification behaviors across all student cohorts in real time.' },
  { icon: '🧠', title: 'Smart Interventions', desc: 'Context-aware nudges triggered by risky usage patterns. Educators send targeted reminders before cognitive dependency sets in.' },
]

const STEPS = [
  { num: '01', label: 'Task Assignment', desc: 'Educator assigns coursework' },
  { num: '02', label: 'AI Interaction', desc: 'Student uses AI assistant' },
  { num: '03', label: 'Risk Detection', desc: 'System scores session risk' },
  { num: '04', label: 'Educator Alert', desc: 'Dashboard flags high-risk' },
  { num: '05', label: 'Intervention', desc: 'Nudge sent to student' },
]

export default function Landing() {
  return (
    <div>
      <section style={{ textAlign: 'center', padding: '32px 0 28px' }}>
        <div style={{ display: 'inline-block', marginBottom: 16 }}>
          <span className="badge badge-blue" style={{ fontSize: '0.78rem', padding: '4px 16px' }}>
            Saint Louis University &middot; MIF 2026 &middot; Information Systems
          </span>
        </div>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)', fontWeight: 800, color: 'var(--navy)', lineHeight: 1.2, marginBottom: 12 }}>
          Eastbrook AI Analytics<br />&amp; Intervention Platform
        </h1>
        <p style={{ fontSize: 'clamp(0.88rem, 1.2vw, 1.05rem)', color: 'var(--text-secondary)', maxWidth: 640, margin: '0 auto 32px', lineHeight: 1.7 }}>
          A training and monitoring platform that educates students on healthy AI usage, detects risky patterns in real time, and empowers educators to intervene before cognitive dependency and physical strain take hold.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/student" className="btn btn-primary">Student Portal</Link>
          <Link to="/educator" className="btn btn-outline">Educator Console</Link>
          <Link to="/dashboard" className="btn" style={{ background: '#8B5CF6', color: '#fff' }}>Dashboard</Link>
          <Link to="/pipeline" className="btn btn-outline">Data Pipeline</Link>
        </div>
      </section>

      <section style={{ marginBottom: 28 }}>
        <div className="grid-3">
          {FEATURES.map(f => (
            <div className="card" key={f.title} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: 6 }}>{f.icon}</div>
              <h3 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>{f.title}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: 28 }}>
        <h2 className="section-title" style={{ textAlign: 'center' }}>How the System Works</h2>
        <p className="section-sub" style={{ textAlign: 'center', margin: '0 auto 28px' }}>
          From task assignment to intervention — the 5-stage pipeline that transforms raw AI usage data into actionable educator alerts.
        </p>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: 0, overflowX: 'auto', padding: '8px 0' }}>
          {STEPS.map((s, i) => (
            <div key={s.num} style={{ display: 'flex', alignItems: 'flex-start' }}>
              <div style={{ textAlign: 'center', width: 140 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: '50%',
                  background: 'var(--accent)', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 8px', fontSize: '0.9rem', fontWeight: 800,
                  boxShadow: '0 4px 12px rgba(59,130,246,.25)'
                }}>
                  {s.num}
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy)' }}>{s.label}</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: 2 }}>{s.desc}</div>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ display: 'flex', alignItems: 'center', paddingTop: 14, color: '#CBD5E1', fontSize: '1.4rem' }}>→</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: 28 }}>
        <div className="card" style={{ background: 'var(--navy)', color: '#fff', textAlign: 'center', padding: '24px 20px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: 6 }}>Explore the System</h3>
          <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,.7)', marginBottom: 16, maxWidth: 460, margin: '0 auto 16px' }}>
            Choose a role to see the platform from different perspectives. Each portal demonstrates core functionality of the proposed MVP.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/student" className="btn" style={{ background: '#3B82F6', color: '#fff' }}>
              🎓 Student Portal
            </Link>
            <Link to="/educator" className="btn" style={{ background: '#10B981', color: '#fff' }}>
              👩‍🏫 Educator Console
            </Link>
            <Link to="/dashboard" className="btn" style={{ background: '#8B5CF6', color: '#fff' }}>
              📊 Analytics Dashboard
            </Link>
            <Link to="/pipeline" className="btn" style={{ background: '#F59E0B', color: '#fff' }}>
              🔧 Data Pipeline
            </Link>
          </div>
        </div>
      </section>

      <section className="card" style={{ marginBottom: 28, padding: '20px clamp(12px,1.5vw,20px)' }}>
        <h2 className="section-title" style={{ fontSize: '0.95rem' }}>Key Statistics from AS-IS Analysis</h2>
        <p className="section-sub">Week 7 observation window — 400 students — Days 1 through 15</p>
        <div className="grid-3" style={{ gap: 12 }}>
          {[
            { val: HERO_STATS.totalDailyPrompts.toLocaleString(), label: 'Daily AI Prompts', color: 'var(--accent)' },
            { val: `${HERO_STATS.avgScreenTime} hrs`, label: 'Avg Screen Time', color: 'var(--amber)' },
            { val: `${HERO_STATS.avgVerificationRate}%`, label: 'Verification Rate', color: 'var(--red)' },
          ].map(k => (
            <div key={k.label} className="kpi-tile" style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
              <div className="kpi-val" style={{ color: k.color }}>{k.val}</div>
              <div className="kpi-label">{k.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="footer-stamp">
        Eastbrook Youth AI Well-Being Initiative &middot; Dr. Tatiana Cardona &middot; Saint Louis University MIF 2026
      </div>
    </div>
  )
}
