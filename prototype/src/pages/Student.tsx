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
  let score = dur * 0.3 + prompts * 0.15
  if (verification === 'no') score += 25
  else if (verification === 'partial') score += 10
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

const TRAINING_MODULES = [
  {
    id: 1,
    icon: '🧠',
    title: 'Understanding Automation Bias',
    desc: 'Learn how over-reliance on AI outputs can weaken critical thinking skills. Understand the difference between using AI as a tool vs. depending on it.',
    duration: '8 min',
    lessons: [
      'What is automation bias and why it matters',
      'Real-world examples of AI over-reliance in education',
      'Self-assessment: Are you over-relying on AI?',
    ],
    completed: true,
  },
  {
    id: 2,
    icon: '✅',
    title: 'The Verification Habit',
    desc: 'Build the habit of fact-checking AI-generated content. Learn a simple 3-step process to verify any AI output before using it.',
    duration: '6 min',
    lessons: [
      'Why AI "hallucinates" — understanding model limitations',
      'The 3-step verification process: Source, Logic, Cross-check',
      'Practice: Spot the errors in AI-generated answers',
    ],
    completed: true,
  },
  {
    id: 3,
    icon: '⏱️',
    title: 'Healthy Session Management',
    desc: 'Discover the 25-5 rule for AI sessions. Learn to recognize when extended screen time starts affecting your focus and physical comfort.',
    duration: '5 min',
    lessons: [
      'The 25-5 rule: 25 minutes on, 5 minutes break',
      'Signs of digital fatigue: eye strain, neck pain, loss of focus',
      'Building a personal session schedule',
    ],
    completed: false,
  },
  {
    id: 4,
    icon: '🎯',
    title: 'Effective Prompt Writing',
    desc: 'Write better prompts to get better answers in fewer tries. Reduce unnecessary prompt volume while improving output quality.',
    duration: '10 min',
    lessons: [
      'Anatomy of a good prompt: context, task, format',
      'Why fewer, better prompts beat many vague ones',
      'Practice: Rewrite 5 weak prompts into strong ones',
    ],
    completed: false,
  },
  {
    id: 5,
    icon: '🤝',
    title: 'AI as a Learning Partner',
    desc: 'Learn how to use AI to enhance your learning instead of replacing it. Strategies for collaboration, not dependency.',
    duration: '7 min',
    lessons: [
      'The difference between AI-assisted and AI-dependent work',
      'Using AI to learn concepts, not just get answers',
      'Creating a personal AI usage contract',
    ],
    completed: false,
  },
]

const TIPS = [
  'Try breaking your AI session into 25-minute intervals with 5-minute breaks to reduce eye strain.',
  'Before submitting, spend 3 minutes cross-checking the AI output with a second source.',
  'Your session duration is above average — consider summarizing what you learned so far before continuing.',
  'High prompt counts may indicate task uncertainty. Try outlining your approach before querying the AI.',
]

const CONTEXTUAL_LESSONS: Record<string, { icon: string; title: string; message: string }> = {
  high_duration: {
    icon: '⏱️',
    title: 'Long Session Detected',
    message: 'Sessions over 60 minutes increase eye strain risk by 40% (Zhang et al., 2024). Try the 25-5 rule: work for 25 minutes, then take a 5-minute break away from the screen.',
  },
  high_prompts: {
    icon: '💬',
    title: 'High Prompt Count',
    message: 'Sending many prompts may mean the task needs clearer framing. Before your next session, spend 2 minutes writing down exactly what you need — this typically reduces prompts by 50%.',
  },
  no_verify: {
    icon: '⚠️',
    title: 'Verification Skipped',
    message: 'Submitting unverified AI outputs can reinforce automation bias (Almutairi et al., 2024). Use the 3-step check: (1) Does the source exist? (2) Does the logic hold? (3) Does a second source agree?',
  },
  low_risk: {
    icon: '🌟',
    title: 'Great Session Habits!',
    message: 'You\'re using AI responsibly — balanced duration, reasonable prompts, and you verified the output. Keep it up! Consistent habits like these build long-term critical thinking skills.',
  },
}

export default function Student() {
  const [subject, setSubject] = useState('')
  const [taskType, setTaskType] = useState('')
  const [duration, setDuration] = useState(30)
  const [prompts, setPrompts] = useState(10)
  const [verification, setVerification] = useState('')
  const [sessions, setSessions] = useState<Session[]>(INITIAL_SESSIONS)
  const [lastRisk, setLastRisk] = useState<number | null>(null)
  const [toast, setToast] = useState('')
  const [activeTab, setActiveTab] = useState<'log' | 'learn'>('log')
  const [expandedModule, setExpandedModule] = useState<number | null>(null)
  const [completedModules, setCompletedModules] = useState<Set<number>>(new Set([1, 2]))
  const [contextLesson, setContextLesson] = useState<typeof CONTEXTUAL_LESSONS[string] | null>(null)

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

    if (risk <= 35) {
      setContextLesson(CONTEXTUAL_LESSONS.low_risk)
    } else if (verification === 'no') {
      setContextLesson(CONTEXTUAL_LESSONS.no_verify)
    } else if (duration > 60) {
      setContextLesson(CONTEXTUAL_LESSONS.high_duration)
    } else if (prompts > 30) {
      setContextLesson(CONTEXTUAL_LESSONS.high_prompts)
    } else {
      setContextLesson(null)
    }

    setSubject('')
    setTaskType('')
    setDuration(30)
    setPrompts(10)
    setVerification('')
    setToast('Session logged successfully!')
    setTimeout(() => setToast(''), 2500)
  }

  const toggleModuleComplete = (id: number) => {
    setCompletedModules(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
    setToast(completedModules.has(id) ? 'Module marked as incomplete' : 'Module completed! Great work!')
    setTimeout(() => setToast(''), 2500)
  }

  const avgRisk = sessions.length ? Math.round(sessions.reduce((a, s) => a + s.risk, 0) / sessions.length) : 0
  const avgDur = sessions.length ? Math.round(sessions.reduce((a, s) => a + s.duration, 0) / sessions.length) : 0
  const completedCount = completedModules.size
  const totalModules = TRAINING_MODULES.length
  const progressPct = Math.round((completedCount / totalModules) * 100)

  return (
    <div>
      <h1 className="section-title">🎓 Student Portal</h1>
      <p className="section-sub">Log your AI sessions, learn healthy AI habits, and track your progress toward responsible AI usage.</p>

      <div style={{ display: 'flex', gap: 4, marginBottom: 20 }}>
        <button
          className={`btn ${activeTab === 'log' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveTab('log')}
          style={{ borderRadius: '8px 0 0 8px' }}
        >
          📝 Session Logger
        </button>
        <button
          className={`btn ${activeTab === 'learn' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveTab('learn')}
          style={{ borderRadius: '0 8px 8px 0' }}
        >
          📚 Training Program
        </button>
      </div>

      {activeTab === 'log' && (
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
              <div className="card" style={{ borderLeft: `4px solid ${riskColor(lastRisk)}`, marginBottom: 20 }}>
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

            {contextLesson && (
              <div className="card" style={{ borderLeft: '4px solid var(--accent)', background: '#F0F7FF' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1.4rem' }}>{contextLesson.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.92rem', marginBottom: 4 }}>
                      {contextLesson.title}
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                      {contextLesson.message}
                    </p>
                    <button
                      className="btn btn-sm btn-outline"
                      style={{ marginTop: 10 }}
                      onClick={() => setActiveTab('learn')}
                    >
                      📚 View Related Training
                    </button>
                  </div>
                </div>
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

            <div className="card" style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--navy)' }}>Training Progress</h3>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>{completedCount}/{totalModules} complete</span>
              </div>
              <div className="risk-meter" style={{ height: 10 }}>
                <div className="risk-meter-fill" style={{ width: `${progressPct}%`, background: 'var(--accent)' }} />
              </div>
              <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                Complete all 5 modules to earn your Healthy AI Usage certificate
              </p>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>Recent Sessions</h3>
              <div style={{ maxHeight: 320, overflowY: 'auto' }}>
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
      )}

      {activeTab === 'learn' && (
        <div>
          <div className="card" style={{ marginBottom: 24, background: 'var(--navy)', color: '#fff', padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 4 }}>Healthy AI Usage Training Program</h3>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,.7)', margin: 0 }}>
                  5 modules designed to help you build responsible, effective AI study habits
                </p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#93C5FD' }}>{progressPct}%</div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,.6)' }}>{completedCount} of {totalModules} complete</div>
              </div>
            </div>
            <div className="risk-meter" style={{ marginTop: 16, background: 'rgba(255,255,255,.15)', height: 8 }}>
              <div className="risk-meter-fill" style={{ width: `${progressPct}%`, background: '#93C5FD' }} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {TRAINING_MODULES.map(mod => {
              const isCompleted = completedModules.has(mod.id)
              const isExpanded = expandedModule === mod.id
              return (
                <div key={mod.id} className="card" style={{
                  borderLeft: `4px solid ${isCompleted ? 'var(--green)' : 'var(--border)'}`,
                  transition: 'all .2s',
                }}>
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}
                    onClick={() => setExpandedModule(isExpanded ? null : mod.id)}
                  >
                    <div style={{
                      width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.4rem',
                      background: isCompleted ? '#D1FAE5' : '#EFF6FF',
                    }}>
                      {isCompleted ? '✅' : mod.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                        <span style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.95rem' }}>
                          Module {mod.id}: {mod.title}
                        </span>
                        {isCompleted && <span className="badge badge-green">Completed</span>}
                      </div>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>{mod.desc}</p>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{mod.duration}</div>
                      <div style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                        {isExpanded ? '▲' : '▼'}
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--navy)', marginBottom: 10 }}>
                        Lessons in this module:
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                        {mod.lessons.map((lesson, i) => (
                          <div key={i} style={{
                            display: 'flex', alignItems: 'center', gap: 10,
                            padding: '10px 14px', background: '#F8FAFC', borderRadius: 8,
                          }}>
                            <div style={{
                              width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                              background: isCompleted ? 'var(--green)' : 'var(--border)',
                              color: isCompleted ? '#fff' : 'var(--text-secondary)',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: '0.72rem', fontWeight: 800,
                            }}>
                              {isCompleted ? '✓' : i + 1}
                            </div>
                            <span style={{ fontSize: '0.84rem', color: 'var(--text)' }}>{lesson}</span>
                          </div>
                        ))}
                      </div>
                      <button
                        className={`btn btn-sm ${isCompleted ? 'btn-outline' : 'btn-primary'}`}
                        onClick={() => toggleModuleComplete(mod.id)}
                      >
                        {isCompleted ? 'Mark as Incomplete' : 'Mark as Completed'}
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="card" style={{ marginTop: 24, background: '#F0F7FF', border: '1.5px solid var(--accent)', textAlign: 'center', padding: '28px' }}>
            <div style={{ fontSize: '2rem', marginBottom: 8 }}>🏆</div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--navy)', marginBottom: 6 }}>
              Healthy AI Usage Certificate
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto 16px' }}>
              Complete all 5 training modules to earn your certificate. This demonstrates your understanding
              of responsible AI usage practices and qualifies you for advanced AI tool access.
            </p>
            <div className="risk-meter" style={{ maxWidth: 300, margin: '0 auto 12px' }}>
              <div className="risk-meter-fill" style={{ width: `${progressPct}%`, background: progressPct === 100 ? 'var(--green)' : 'var(--accent)' }} />
            </div>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: progressPct === 100 ? 'var(--green)' : 'var(--text-secondary)' }}>
              {progressPct === 100 ? '🎉 Certificate Earned!' : `${completedCount} of ${totalModules} modules completed`}
            </span>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
