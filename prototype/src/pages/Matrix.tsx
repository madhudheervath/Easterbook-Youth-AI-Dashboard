const TEAM = [
  { name: 'Arjun Penmatsa', role: 'Data & Analytics Lead' },
  { name: 'Team Member B', role: 'Frontend Engineer' },
  { name: 'Team Member C', role: 'Research Lead' },
  { name: 'Team Member D', role: 'Project Manager' },
]

type RACI = 'R' | 'A' | 'C' | 'I'

const DELIVERABLES: { label: string; assignments: RACI[] }[] = [
  { label: 'Dataset Generation (Synthetic CSV)', assignments: ['R', 'I', 'C', 'A'] },
  { label: 'Data Dashboard Development', assignments: ['R', 'R', 'I', 'A'] },
  { label: 'Literature Review (18 Papers)', assignments: ['C', 'I', 'R', 'A'] },
  { label: 'Prototype Development (MVP)', assignments: ['R', 'R', 'C', 'A'] },
  { label: 'Presentation Deck', assignments: ['C', 'I', 'C', 'R'] },
  { label: 'Project Documentation', assignments: ['C', 'I', 'R', 'R'] },
  { label: 'Architecture & Mock-ups', assignments: ['R', 'C', 'I', 'A'] },
  { label: 'Deployment & Hosting', assignments: ['R', 'R', 'I', 'A'] },
]

function RACICell({ value }: { value: RACI }) {
  return <span className={`raci-cell raci-${value}`}>{value}</span>
}

export default function Matrix() {
  return (
    <div>
      <h1 className="section-title">📋 Responsibility Matrix (RACI)</h1>
      <p className="section-sub">
        Division of work across the project team. Each deliverable is mapped to team members using
        Responsible, Accountable, Consulted, and Informed designations.
      </p>

      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 20 }}>
          {[
            { code: 'R', label: 'Responsible', desc: 'Does the work' },
            { code: 'A', label: 'Accountable', desc: 'Owns the outcome' },
            { code: 'C', label: 'Consulted', desc: 'Provides input' },
            { code: 'I', label: 'Informed', desc: 'Kept in the loop' },
          ].map(l => (
            <div key={l.code} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className={`raci-cell raci-${l.code}`}>{l.code}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.82rem' }}>{l.label}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{l.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="table-wrap">
          <table className="raci-table">
            <thead>
              <tr>
                <th style={{ minWidth: 220 }}>Deliverable</th>
                {TEAM.map(t => (
                  <th key={t.name}>
                    <div>{t.name}</div>
                    <div style={{ fontWeight: 500, fontSize: '0.68rem', textTransform: 'none', color: 'var(--text-secondary)' }}>{t.role}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DELIVERABLES.map(d => (
                <tr key={d.label}>
                  <td style={{ fontWeight: 600, textAlign: 'left' }}>{d.label}</td>
                  {d.assignments.map((a, i) => (
                    <td key={i}><RACICell value={a} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>Division of Work — Narrative</h3>
        <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
          <p style={{ marginBottom: 12 }}>
            <strong>Arjun Penmatsa (Data & Analytics Lead)</strong> is responsible for the core technical deliverables: generating the 12,000-row synthetic dataset using Python/Pandas, developing the interactive data storytelling dashboard (React + Recharts + Tailwind), building the MVP prototype, and managing deployment infrastructure on Replit. Arjun also designed the system architecture and mock-up diagrams.
          </p>
          <p style={{ marginBottom: 12 }}>
            <strong>Team Member B (Frontend Engineer)</strong> contributes to dashboard development and prototype UI implementation, ensuring responsive design and cross-browser compatibility. They collaborate with Arjun on component architecture and visual polish.
          </p>
          <p style={{ marginBottom: 12 }}>
            <strong>Team Member C (Research Lead)</strong> is responsible for the comprehensive literature review spanning 18 peer-reviewed papers, providing the academic foundation that grounds every chart narrative. They also contribute to project documentation and provide consultation on data interpretation.
          </p>
          <p>
            <strong>Team Member D (Project Manager)</strong> is accountable for overall project delivery, presentation deck creation, documentation quality, and stakeholder communication with Dr. Tatiana Cardona. They ensure all deliverables meet SLU MIF 2026 submission standards and deadlines.
          </p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>Project Timeline</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Phase</th><th>Weeks</th><th>Status</th><th>Key Deliverable</th></tr>
            </thead>
            <tbody>
              {[
                { phase: 'Project Charter', weeks: '1–2', status: 'Complete', deliverable: 'Charter document & presentation' },
                { phase: 'Data Architecture', weeks: '3–4', status: 'Complete', deliverable: 'ERD, architecture diagrams, mock-ups' },
                { phase: 'Dataset & Dashboard', weeks: '5–6', status: 'Complete', deliverable: 'Synthetic CSV + 10-chart dashboard' },
                { phase: 'MVP Prototype', weeks: '7', status: 'In Progress', deliverable: 'Interactive prototype (this app)' },
                { phase: 'Final Submission', weeks: '8', status: 'Upcoming', deliverable: 'Refined MVP + video demo' },
              ].map(r => (
                <tr key={r.phase}>
                  <td style={{ fontWeight: 600 }}>{r.phase}</td>
                  <td>{r.weeks}</td>
                  <td>
                    <span className={`badge ${r.status === 'Complete' ? 'badge-green' : r.status === 'In Progress' ? 'badge-amber' : 'badge-blue'}`}>
                      {r.status}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{r.deliverable}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 20, marginBottom: 8 }}>
        <button className="btn btn-outline btn-sm" onClick={() => window.print()}>
          🖨 Print / Export to PDF
        </button>
      </div>

      <div className="footer-stamp">
        Updated: Week 7 &middot; Saint Louis University MIF 2026 &middot; Information Systems &middot; Dr. Tatiana Cardona
      </div>
    </div>
  )
}
