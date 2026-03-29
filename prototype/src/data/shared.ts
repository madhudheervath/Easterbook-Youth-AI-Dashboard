export interface StudentRecord {
  id: number
  name: string
  grade: string
  reliance: string
  riskScore: number
  lastSession: string
  verificationRate: number
}

export const ROSTER: StudentRecord[] = [
  { id: 1, name: 'Aiden M.', grade: '8th', reliance: 'Over', riskScore: 82, lastSession: '25 min ago', verificationRate: 32 },
  { id: 2, name: 'Sofia R.', grade: '7th', reliance: 'Appropriate', riskScore: 41, lastSession: '1 hr ago', verificationRate: 78 },
  { id: 3, name: 'Jayden K.', grade: '8th', reliance: 'Over', riskScore: 91, lastSession: '10 min ago', verificationRate: 18 },
  { id: 4, name: 'Mia L.', grade: '7th', reliance: 'Under', riskScore: 22, lastSession: '3 hrs ago', verificationRate: 89 },
  { id: 5, name: 'Ethan W.', grade: '8th', reliance: 'Over', riskScore: 76, lastSession: '40 min ago', verificationRate: 29 },
  { id: 6, name: 'Isabella P.', grade: '7th', reliance: 'Appropriate', riskScore: 55, lastSession: '2 hrs ago', verificationRate: 62 },
  { id: 7, name: 'Liam D.', grade: '8th', reliance: 'Over', riskScore: 88, lastSession: '5 min ago', verificationRate: 21 },
  { id: 8, name: 'Ava T.', grade: '7th', reliance: 'Appropriate', riskScore: 38, lastSession: '4 hrs ago', verificationRate: 71 },
  { id: 9, name: 'Noah J.', grade: '8th', reliance: 'Over', riskScore: 73, lastSession: '30 min ago', verificationRate: 35 },
  { id: 10, name: 'Emma S.', grade: '7th', reliance: 'Under', riskScore: 19, lastSession: '6 hrs ago', verificationRate: 92 },
  { id: 11, name: 'Lucas B.', grade: '8th', reliance: 'Appropriate', riskScore: 48, lastSession: '1.5 hrs ago', verificationRate: 58 },
  { id: 12, name: 'Olivia H.', grade: '7th', reliance: 'Over', riskScore: 79, lastSession: '20 min ago', verificationRate: 27 },
  { id: 13, name: 'Mason G.', grade: '8th', reliance: 'Appropriate', riskScore: 44, lastSession: '2.5 hrs ago', verificationRate: 65 },
  { id: 14, name: 'Charlotte F.', grade: '7th', reliance: 'Under', riskScore: 15, lastSession: '8 hrs ago', verificationRate: 94 },
  { id: 15, name: 'James N.', grade: '8th', reliance: 'Over', riskScore: 85, lastSession: '15 min ago', verificationRate: 24 },
]

export const HERO_STATS = {
  totalDailyPrompts: 14119,
  avgScreenTime: 8.6,
  avgVerificationRate: 56,
  avgEyeDryness: 7.1,
}

export const DAILY_TOTALS = [
  { day: 1, label: 'D1', totalPrompts: 14090, avgPrompts: 35.2, avgVerification: 56.6, screenTime: 8.3, eyeDry: 6.8 },
  { day: 2, label: 'D2', totalPrompts: 14151, avgPrompts: 35.4, avgVerification: 56.0, screenTime: 8.4, eyeDry: 6.9 },
  { day: 3, label: 'D3', totalPrompts: 13921, avgPrompts: 34.8, avgVerification: 56.1, screenTime: 8.2, eyeDry: 7.0 },
  { day: 4, label: 'D4', totalPrompts: 14542, avgPrompts: 36.4, avgVerification: 56.3, screenTime: 8.7, eyeDry: 7.0 },
  { day: 5, label: 'D5', totalPrompts: 14263, avgPrompts: 35.7, avgVerification: 56.4, screenTime: 8.5, eyeDry: 7.1 },
  { day: 6, label: 'D6', totalPrompts: 13993, avgPrompts: 35.0, avgVerification: 54.5, screenTime: 8.4, eyeDry: 7.1 },
  { day: 7, label: 'D7', totalPrompts: 13936, avgPrompts: 34.8, avgVerification: 56.2, screenTime: 8.3, eyeDry: 7.0 },
  { day: 8, label: 'D8', totalPrompts: 14123, avgPrompts: 35.3, avgVerification: 57.2, screenTime: 8.5, eyeDry: 7.2 },
  { day: 9, label: 'D9', totalPrompts: 14111, avgPrompts: 35.3, avgVerification: 55.9, screenTime: 8.6, eyeDry: 7.1 },
  { day: 10, label: 'D10', totalPrompts: 14195, avgPrompts: 35.5, avgVerification: 56.8, screenTime: 8.7, eyeDry: 7.2 },
  { day: 11, label: 'D11', totalPrompts: 14001, avgPrompts: 35.0, avgVerification: 56.3, screenTime: 8.5, eyeDry: 7.0 },
  { day: 12, label: 'D12', totalPrompts: 14358, avgPrompts: 35.9, avgVerification: 56.3, screenTime: 8.8, eyeDry: 7.3 },
  { day: 13, label: 'D13', totalPrompts: 13857, avgPrompts: 34.6, avgVerification: 55.7, screenTime: 8.9, eyeDry: 7.2 },
  { day: 14, label: 'D14', totalPrompts: 14019, avgPrompts: 35.0, avgVerification: 55.5, screenTime: 8.7, eyeDry: 7.1 },
  { day: 15, label: 'D15', totalPrompts: 14230, avgPrompts: 35.6, avgVerification: 54.4, screenTime: 8.6, eyeDry: 7.1 },
]

export const VERIFY_BY_COMPLEXITY = [
  { complexity: 'Low', rate: 66.0 },
  { complexity: 'Medium', rate: 53.6 },
  { complexity: 'High', rate: 40.4 },
]

export const RELIANCE_DIST = [
  { name: 'Over-Reliant', value: 38, color: '#EF4444', count: 152 },
  { name: 'Appropriate', value: 42, color: '#3B82F6', count: 168 },
  { name: 'Under-Reliant', value: 20, color: '#10B981', count: 80 },
]

export const SESSION_VS_SYMPTOMS = [
  { duration: '<60 min', eyeDry: 2.39, neckPain: 1.99 },
  { duration: '60–120 min', eyeDry: 5.1, neckPain: 4.2 },
  { duration: '120–180 min', eyeDry: 6.8, neckPain: 5.6 },
  { duration: '>180 min', eyeDry: 8.39, neckPain: 7.0 },
]

export const SOCIAL_BEHAVIOR = [
  { label: 'Social Messaging', pct: 37, risk: 'medium' as const },
  { label: 'Serious Topics', pct: 28.6, risk: 'high' as const },
  { label: 'PII Shared', pct: 13, risk: 'critical' as const },
]

export const RADAR_DATA = [
  { axis: 'Verification', over: 36, appropriate: 58, under: 76 },
  { axis: 'Serious Topics', over: 33, appropriate: 28, under: 17 },
  { axis: 'PII Shared', over: 14, appropriate: 13, under: 12 },
  { axis: 'Harmful Exposure', over: 15, appropriate: 13, under: 11 },
  { axis: 'Confidence w/o AI', over: 67, appropriate: 77, under: 89 },
]

export const SUBJECT_RISK = [
  { subject: 'Science', risk: 72, sessions: 140 },
  { subject: 'ELA', risk: 68, sessions: 95 },
  { subject: 'Computer Science', risk: 61, sessions: 110 },
  { subject: 'Social Studies', risk: 52, sessions: 80 },
  { subject: 'Mathematics', risk: 45, sessions: 120 },
  { subject: 'Art & Design', risk: 35, sessions: 55 },
]

export const RISK_TREND = DAILY_TOTALS.map(d => ({
  label: d.label,
  atRisk: Math.round(152 + (d.day - 8) * 1.4 + (d.avgVerification < 56 ? 3 : -1)),
  avgRisk: Math.round(58 + (d.day - 8) * 0.3 + (d.avgVerification < 56 ? 2 : -1)),
}))

export const SESSION_DIST = [
  { range: '<30 min', count: 85, pct: 21 },
  { range: '30–60 min', count: 120, pct: 30 },
  { range: '60–120 min', count: 130, pct: 33 },
  { range: '120–180 min', count: 45, pct: 11 },
  { range: '>180 min', count: 20, pct: 5 },
]

export const SUBJECTS = ['Mathematics', 'English Language Arts', 'Science', 'Social Studies', 'Computer Science', 'Art & Design']
export const TASK_TYPES = ['Research', 'Writing', 'Problem Solving', 'Other']

export const AT_RISK_THRESHOLD = 70

export function riskColor(r: number) {
  if (r <= 35) return 'var(--green)'
  if (r <= 65) return 'var(--amber)'
  return 'var(--red)'
}

export function riskLabel(r: number) {
  if (r <= 35) return 'Low'
  if (r <= 65) return 'Moderate'
  return 'High'
}

export function calcRisk(dur: number, prompts: number, verification: string): number {
  let score = dur * 0.3 + prompts * 0.15
  if (verification === 'no') score += 25
  else if (verification === 'partial') score += 10
  return Math.min(100, Math.max(0, Math.round(score)))
}
