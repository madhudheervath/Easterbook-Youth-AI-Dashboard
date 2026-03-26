import { useState, useEffect, useMemo } from 'react';

export type AgeFilter = 'all' | '13-14' | '15-17';
export type MetricFocus = 'all' | 'cognitive' | 'physical' | 'social';

export interface Filters {
  age: AgeFilter;
  reliance: Set<string>;
  dayRange: [number, number];
  metric: MetricFocus;
}

export interface HeroStats {
  totalDailyPrompts: number;
  avgScreenTime: number;
  avgVerificationRate: number;
  avgEyeDryness: number;
}

export interface DailyTotal {
  day: number;
  totalPrompts: number;
  avgPrompts: number;
  avgVerification: number;
}

export interface DotRecord {
  prompts: number;
  reliance: string;
  ageGroup: string;
}

export interface WaffleData {
  verified: number;
  unverified: number;
}

export interface UserPoint {
  userId: number;
  relianceBaseline: number;
  verificationRate: number;
  relianceType: string;
  ageGroup: string;
}

export interface SlopePoint {
  complexity: number;
  label: string;
  verificationRate: number;
}

export interface HeatmapCell {
  day: number;
  bucket: string;
  bucketLabel: string;
  avgEyeDryness: number;
  count: number;
}

export interface BubblePoint {
  screenTime: number;
  eyeDryness: number;
  neckPain: number;
  ageGroup: string;
}

export interface DumbbellRow {
  metric: string;
  short: number;
  long: number;
}

export interface BubbleItem {
  label: string;
  value: number;
  unit: string;
  description: string;
  color: string;
}

export interface RadarEntry {
  type: string;
  color: string;
  count: number;
  axes: Record<string, number>;
}

export interface DatasetBundle {
  heroStats: HeroStats;
  dailyTotals: DailyTotal[];
  dotStrip: DotRecord[];
  waffle: WaffleData;
  perUser: UserPoint[];
  slope: SlopePoint[];
  heatmap: HeatmapCell[];
  bubbleSample: BubblePoint[];
  dumbbell: DumbbellRow[];
  packedBubble: BubbleItem[];
  radar: RadarEntry[];
}

export interface AppData {
  heroStats: HeroStats | null;
  dailyTotals: DailyTotal[];
  dotStrip: DotRecord[];
  waffle: WaffleData | null;
  perUser: UserPoint[];
  slope: SlopePoint[];
  heatmap: HeatmapCell[];
  bubbleScatter: BubblePoint[];
  dumbbell: DumbbellRow[];
  packedBubble: BubbleItem[];
  radar: RadarEntry[];
}

interface RawRow {
  user_id: number;
  day: number;
  reliance_type: string;
  age_group: string;
  ai_prompts_per_day: number;
  screen_time_hours: number;
  verification_rate: number;
  eye_dryness_score: number;
  neck_pain_score: number;
  verification_complexity: number;
  continuous_use_minutes: number;
  ai_for_social_messages: number;
  serious_topics_with_ai: number;
  pii_shared: number;
  mood_checkins: number;
  emotional_support_requests: number;
  harmful_exposure_count: number;
  confidence_without_ai: number;
  ai_reliance_baseline: number;
}

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(path);
  return res.json() as Promise<T>;
}

type AgeFilteredMap = Record<string, DatasetBundle>;

function avg(arr: number[]): number {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

function shuffle<T>(arr: T[]): T[] {
  const rng = seededRandom(42);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function computeFromRaw(rows: RawRow[]): DatasetBundle {
  const dailyTotals: DailyTotal[] = [];
  const days = [...new Set(rows.map((r) => r.day))].sort((a, b) => a - b);
  for (const d of days) {
    const dayRows = rows.filter((r) => r.day === d);
    dailyTotals.push({
      day: d,
      totalPrompts: Math.round(dayRows.reduce((s, r) => s + r.ai_prompts_per_day, 0)),
      avgPrompts: Math.round(avg(dayRows.map((r) => r.ai_prompts_per_day)) * 10) / 10,
      avgVerification: Math.round(avg(dayRows.map((r) => r.verification_rate)) * 1000) / 1000,
    });
  }

  const avgVerificationRate = Math.round(avg(rows.map((r) => r.verification_rate)) * 1000) / 10;
  const heroStats: HeroStats = {
    totalDailyPrompts: dailyTotals.length ? Math.round(avg(dailyTotals.map((d) => d.totalPrompts))) : 0,
    avgScreenTime: Math.round(avg(rows.map((r) => r.screen_time_hours)) * 10) / 10,
    avgVerificationRate,
    avgEyeDryness: Math.round(avg(rows.map((r) => r.eye_dryness_score)) * 10) / 10,
  };

  const dotStrip: DotRecord[] = rows.map((r) => ({
    prompts: r.ai_prompts_per_day,
    reliance: r.reliance_type,
    ageGroup: r.age_group,
  }));

  const waffle: WaffleData = {
    verified: Math.round(avgVerificationRate),
    unverified: 100 - Math.round(avgVerificationRate),
  };

  const userIds = [...new Set(rows.map((r) => r.user_id))];
  const perUser: UserPoint[] = userIds.map((uid) => {
    const ur = rows.filter((r) => r.user_id === uid);
    return {
      userId: uid,
      relianceBaseline: ur[0].ai_reliance_baseline,
      verificationRate: Math.round(avg(ur.map((r) => r.verification_rate)) * 1000) / 1000,
      relianceType: ur[0].reliance_type,
      ageGroup: ur[0].age_group,
    };
  });

  const slope: SlopePoint[] = [1, 2, 3].map((c) => {
    const cRows = rows.filter((r) => r.verification_complexity === c);
    return {
      complexity: c,
      label: c === 1 ? 'Low' : c === 2 ? 'Medium' : 'High',
      verificationRate: cRows.length ? Math.round(avg(cRows.map((r) => r.verification_rate)) * 1000) / 10 : 0,
    };
  });

  const BUCKETS = [
    { key: '<60', label: '< 60 min', min: 0, max: 60 },
    { key: '60-120', label: '60-120 min', min: 60, max: 120 },
    { key: '120-180', label: '120-180 min', min: 120, max: 180 },
    { key: '>180', label: '> 180 min', min: 180, max: Infinity },
  ];
  const heatmap: HeatmapCell[] = [];
  for (const d of days) {
    for (const b of BUCKETS) {
      const bRows = rows.filter(
        (r) => r.day === d && r.continuous_use_minutes >= b.min && r.continuous_use_minutes < b.max,
      );
      heatmap.push({
        day: d,
        bucket: b.key,
        bucketLabel: b.label,
        avgEyeDryness: bRows.length ? Math.round(avg(bRows.map((r) => r.eye_dryness_score)) * 10) / 10 : 0,
        count: bRows.length,
      });
    }
  }

  const bubbleSample: BubblePoint[] = shuffle(rows)
    .slice(0, 600)
    .map((r) => ({
      screenTime: Math.round(r.screen_time_hours * 10) / 10,
      eyeDryness: Math.round(r.eye_dryness_score * 10) / 10,
      neckPain: Math.round(r.neck_pain_score * 10) / 10,
      ageGroup: r.age_group,
    }));

  const shortSession = rows.filter((r) => r.continuous_use_minutes < 60);
  const longSession = rows.filter((r) => r.continuous_use_minutes > 180);
  const dumbbell: DumbbellRow[] = [
    {
      metric: 'Eye Dryness',
      short: shortSession.length ? Math.round(avg(shortSession.map((r) => r.eye_dryness_score)) * 100) / 100 : 0,
      long: longSession.length ? Math.round(avg(longSession.map((r) => r.eye_dryness_score)) * 100) / 100 : 0,
    },
    {
      metric: 'Neck Pain',
      short: shortSession.length ? Math.round(avg(shortSession.map((r) => r.neck_pain_score)) * 100) / 100 : 0,
      long: longSession.length ? Math.round(avg(longSession.map((r) => r.neck_pain_score)) * 100) / 100 : 0,
    },
  ];

  const total = rows.length || 1;
  const packedBubble: BubbleItem[] = [
    { label: 'Social Messaging', value: Math.round((rows.filter((r) => r.ai_for_social_messages === 1).length / total) * 1000) / 10, unit: '% of student-days', description: 'AI used for personal/social messages', color: '#f59e0b' },
    { label: 'Serious Topics', value: Math.round((rows.filter((r) => r.serious_topics_with_ai === 1).length / total) * 1000) / 10, unit: '% of student-days', description: 'AI consulted on serious life topics', color: '#ef4444' },
    { label: 'PII Shared', value: Math.round((rows.filter((r) => r.pii_shared === 1).length / total) * 1000) / 10, unit: '% of student-days', description: 'Personal info shared with AI', color: '#dc2626' },
    { label: 'Mood Check-ins', value: Math.round(avg(rows.map((r) => r.mood_checkins)) * 100) / 100, unit: 'avg per day', description: 'Daily emotional check-ins via AI', color: '#f97316' },
    { label: 'Emotional Support', value: Math.round(avg(rows.map((r) => r.emotional_support_requests)) * 100) / 100, unit: 'avg requests/day', description: 'Support requests sent to AI', color: '#b45309' },
  ];

  const relTypes = ['overreliance', 'appropriate', 'underreliance'] as const;
  const relColors: Record<string, string> = { overreliance: '#ef4444', appropriate: '#f59e0b', underreliance: '#22c55e' };
  const radar: RadarEntry[] = relTypes.map((rt) => {
    const rRows = rows.filter((r) => r.reliance_type === rt);
    if (!rRows.length) return { type: rt, color: relColors[rt], count: 0, axes: { 'Verification Rate': 0, 'Serious Topics %': 0, 'PII Shared %': 0, 'Harmful Exposure': 0, 'Confidence Without AI': 0 } };
    return {
      type: rt,
      color: relColors[rt],
      count: rRows.length,
      axes: {
        'Verification Rate': Math.round(avg(rRows.map((r) => r.verification_rate)) * 100),
        'Serious Topics %': Math.round((rRows.filter((r) => r.serious_topics_with_ai === 1).length / rRows.length) * 100),
        'PII Shared %': Math.round((rRows.filter((r) => r.pii_shared === 1).length / rRows.length) * 100),
        'Harmful Exposure': Math.min(100, Math.round(avg(rRows.map((r) => r.harmful_exposure_count)) * 100)),
        'Confidence Without AI': Math.round(avg(rRows.map((r) => r.confidence_without_ai)) * 25),
      },
    };
  });

  return { heroStats, dailyTotals, dotStrip, waffle, perUser, slope, heatmap, bubbleSample, dumbbell, packedBubble, radar };
}

function parseRawRows(data: { cols: string[]; rows: unknown[][] }): RawRow[] {
  const { cols, rows } = data;
  return rows.map((r) => {
    const obj: Record<string, unknown> = {};
    cols.forEach((c, i) => { obj[c] = r[i]; });
    return obj as unknown as RawRow;
  });
}

function filtersAreDefault(filters: Filters): boolean {
  return (
    filters.age === 'all' &&
    (filters.reliance.size === 3 || filters.reliance.size === 0) &&
    filters.dayRange[0] <= 1 &&
    filters.dayRange[1] >= 15
  );
}

export function useData(filters: Filters): { data: AppData; loading: boolean } {
  const [baseData, setBaseData] = useState<DatasetBundle | null>(null);
  const [ageFiltered, setAgeFiltered] = useState<AgeFilteredMap>({});
  const [rawRows, setRawRows] = useState<RawRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      const [heroStats, dailyTotals, dotStrip, waffle, perUser, slope, heatmap, bubbleSample, dumbbell, packedBubble, radar, filtered, rawData] =
        await Promise.all([
          fetchJson<HeroStats>('/data/hero_stats.json'),
          fetchJson<DailyTotal[]>('/data/daily_totals.json'),
          fetchJson<DotRecord[]>('/data/dot_strip.json'),
          fetchJson<WaffleData>('/data/waffle.json'),
          fetchJson<UserPoint[]>('/data/per_user.json'),
          fetchJson<SlopePoint[]>('/data/slope.json'),
          fetchJson<HeatmapCell[]>('/data/heatmap.json'),
          fetchJson<BubblePoint[]>('/data/bubble_scatter.json'),
          fetchJson<DumbbellRow[]>('/data/dumbbell.json'),
          fetchJson<BubbleItem[]>('/data/packed_bubble.json'),
          fetchJson<RadarEntry[]>('/data/radar.json'),
          fetchJson<AgeFilteredMap>('/data/age_filtered.json'),
          fetchJson<{ cols: string[]; rows: unknown[][] }>('/data/raw_rows.json'),
        ]);
      const base: DatasetBundle = { heroStats, dailyTotals, dotStrip, waffle, perUser, slope, heatmap, bubbleSample, dumbbell, packedBubble, radar };

      if (cancelled) return;
      setBaseData(base);
      setAgeFiltered(filtered);
      setRawRows(parseRawRows(rawData));
      setLoading(false);
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const data: AppData = useMemo(() => {
    if (!baseData) {
      return {
        heroStats: null, dailyTotals: [], dotStrip: [], waffle: null,
        perUser: [], slope: [], heatmap: [], bubbleScatter: [],
        dumbbell: [], packedBubble: [], radar: [],
      };
    }

    const relianceActive = filters.reliance.size > 0 && filters.reliance.size < 3;
    const dayRangeActive = filters.dayRange[0] > 1 || filters.dayRange[1] < 15;
    const needsRecompute = relianceActive || dayRangeActive;

    if (!needsRecompute && filtersAreDefault(filters)) {
      const source = filters.age !== 'all' && ageFiltered[filters.age] ? ageFiltered[filters.age] : baseData;
      return {
        heroStats: source.heroStats,
        dailyTotals: source.dailyTotals,
        dotStrip: source.dotStrip,
        waffle: source.waffle,
        perUser: source.perUser,
        slope: source.slope,
        heatmap: source.heatmap,
        bubbleScatter: source.bubbleSample,
        dumbbell: source.dumbbell,
        packedBubble: source.packedBubble,
        radar: source.radar,
      };
    }

    let filtered = rawRows;

    if (filters.age !== 'all') {
      filtered = filtered.filter((r) => r.age_group === filters.age);
    }

    if (relianceActive) {
      filtered = filtered.filter((r) => filters.reliance.has(r.reliance_type));
    }

    const [dayMin, dayMax] = filters.dayRange;
    if (dayRangeActive) {
      filtered = filtered.filter((r) => r.day >= dayMin && r.day <= dayMax);
    }

    if (filtered.length === 0) {
      return {
        heroStats: { totalDailyPrompts: 0, avgScreenTime: 0, avgVerificationRate: 0, avgEyeDryness: 0 },
        dailyTotals: [], dotStrip: [], waffle: { verified: 0, unverified: 100 },
        perUser: [], slope: [], heatmap: [], bubbleScatter: [],
        dumbbell: [], packedBubble: [], radar: [],
      };
    }

    const computed = computeFromRaw(filtered);
    return {
      heroStats: computed.heroStats,
      dailyTotals: computed.dailyTotals,
      dotStrip: computed.dotStrip,
      waffle: computed.waffle,
      perUser: computed.perUser,
      slope: computed.slope,
      heatmap: computed.heatmap,
      bubbleScatter: computed.bubbleSample,
      dumbbell: computed.dumbbell,
      packedBubble: computed.packedBubble,
      radar: computed.radar,
    };
  }, [baseData, ageFiltered, rawRows, filters]);

  return { data, loading };
}
