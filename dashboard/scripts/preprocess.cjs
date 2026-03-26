const fs = require("fs");
const path = require("path");

const CSV_PATH = process.env.CSV_PATH || path.join(__dirname, "../../Arjun/synthetic_eastbrook_user_day.csv");
if (!fs.existsSync(CSV_PATH)) {
  console.error(`CSV file not found at: ${CSV_PATH}`);
  console.error("Set CSV_PATH environment variable or place the CSV at the default location.");
  process.exit(1);
}
const OUT_DIR = path.join(__dirname, "../public/data");

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

// ── Parse CSV ──────────────────────────────────────────────────────────────
const raw = fs.readFileSync(CSV_PATH, "utf8");
const lines = raw.trim().split("\n");
const headers = lines[0].split(",").map((h) => h.trim());

// Match pure integers and decimals (including negatives) but NOT strings like "13-14"
const NUMERIC_RE = /^-?\d+(\.\d+)?$/;

function parseRow(line) {
  const vals = line.split(",");
  const row = {};
  headers.forEach((h, i) => {
    const v = (vals[i] || "").trim();
    row[h] = NUMERIC_RE.test(v) ? parseFloat(v) : v;
  });
  return row;
}

const allRows = lines.slice(1).map(parseRow);
const asis = allRows.filter((r) => r.phase === "AS-IS");

console.log(`Total rows: ${allRows.length}, AS-IS rows: ${asis.length}`);
console.log("Age groups found:", [...new Set(asis.map((r) => r.age_group))]);

function avg(arr) {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

function shuffle(arr) {
  const rng = seededRandom(42);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function write(name, data) {
  fs.writeFileSync(path.join(OUT_DIR, name), JSON.stringify(data));
  console.log(`Wrote ${name}`);
}

// ── Compute all stats for a given subset of AS-IS rows ────────────────────
function computeStats(rows) {
  // Daily totals
  const dailyTotals = [];
  for (let d = 1; d <= 15; d++) {
    const dayRows = rows.filter((r) => r.day === d);
    dailyTotals.push({
      day: d,
      totalPrompts: Math.round(dayRows.reduce((s, r) => s + r.ai_prompts_per_day, 0)),
      avgPrompts: Math.round(avg(dayRows.map((r) => r.ai_prompts_per_day)) * 10) / 10,
      avgVerification: Math.round(avg(dayRows.map((r) => r.verification_rate)) * 1000) / 1000,
    });
  }

  // Hero stats
  const avgVerificationRate = Math.round(avg(rows.map((r) => r.verification_rate)) * 1000) / 10;
  const heroStats = {
    totalDailyPrompts: Math.round(avg(dailyTotals.map((d) => d.totalPrompts))),
    avgScreenTime: Math.round(avg(rows.map((r) => r.screen_time_hours)) * 10) / 10,
    avgVerificationRate,
    avgEyeDryness: Math.round(avg(rows.map((r) => r.eye_dryness_score)) * 10) / 10,
  };

  // Dot strip
  const dotStrip = rows.map((r) => ({
    prompts: r.ai_prompts_per_day,
    reliance: r.reliance_type,
    ageGroup: r.age_group,
  }));

  // Waffle
  const waffle = {
    verified: Math.round(avgVerificationRate),
    unverified: 100 - Math.round(avgVerificationRate),
  };

  // Per-user scatter
  const userIds = [...new Set(rows.map((r) => r.user_id))];
  const perUser = userIds.map((uid) => {
    const ur = rows.filter((r) => r.user_id === uid);
    return {
      userId: uid,
      relianceBaseline: ur[0].ai_reliance_baseline,
      verificationRate: Math.round(avg(ur.map((r) => r.verification_rate)) * 1000) / 1000,
      relianceType: ur[0].reliance_type,
      ageGroup: ur[0].age_group,
    };
  });

  // Slope chart
  const slope = [1, 2, 3].map((c) => {
    const cRows = rows.filter((r) => r.verification_complexity === c);
    return {
      complexity: c,
      label: c === 1 ? "Low" : c === 2 ? "Medium" : "High",
      verificationRate: Math.round(avg(cRows.map((r) => r.verification_rate)) * 1000) / 10,
    };
  });

  // Heatmap
  const BUCKETS = [
    { key: "<60", label: "< 60 min", min: 0, max: 60 },
    { key: "60-120", label: "60–120 min", min: 60, max: 120 },
    { key: "120-180", label: "120–180 min", min: 120, max: 180 },
    { key: ">180", label: "> 180 min", min: 180, max: Infinity },
  ];
  const heatmap = [];
  for (let d = 1; d <= 15; d++) {
    for (const b of BUCKETS) {
      const bRows = rows.filter(
        (r) => r.day === d && r.continuous_use_minutes >= b.min && r.continuous_use_minutes < b.max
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

  // Bubble scatter (600 sample)
  const bubbleSample = shuffle(rows)
    .slice(0, 600)
    .map((r) => ({
      screenTime: Math.round(r.screen_time_hours * 10) / 10,
      eyeDryness: Math.round(r.eye_dryness_score * 10) / 10,
      neckPain: Math.round(r.neck_pain_score * 10) / 10,
      ageGroup: r.age_group,
    }));

  // Dumbbell
  const shortSession = rows.filter((r) => r.continuous_use_minutes < 60);
  const longSession = rows.filter((r) => r.continuous_use_minutes > 180);
  const dumbbell = [
    {
      metric: "Eye Dryness",
      short: shortSession.length ? Math.round(avg(shortSession.map((r) => r.eye_dryness_score)) * 100) / 100 : 0,
      long: longSession.length ? Math.round(avg(longSession.map((r) => r.eye_dryness_score)) * 100) / 100 : 0,
    },
    {
      metric: "Neck Pain",
      short: shortSession.length ? Math.round(avg(shortSession.map((r) => r.neck_pain_score)) * 100) / 100 : 0,
      long: longSession.length ? Math.round(avg(longSession.map((r) => r.neck_pain_score)) * 100) / 100 : 0,
    },
  ];

  // Packed bubble
  const total = rows.length;
  const packedBubble = [
    { label: "Social Messaging", value: Math.round((rows.filter((r) => r.ai_for_social_messages === 1).length / total) * 1000) / 10, unit: "% of student-days", description: "AI used for personal/social messages", color: "#f59e0b" },
    { label: "Serious Topics", value: Math.round((rows.filter((r) => r.serious_topics_with_ai === 1).length / total) * 1000) / 10, unit: "% of student-days", description: "AI consulted on serious life topics", color: "#ef4444" },
    { label: "PII Shared", value: Math.round((rows.filter((r) => r.pii_shared === 1).length / total) * 1000) / 10, unit: "% of student-days", description: "Personal info shared with AI", color: "#dc2626" },
    { label: "Mood Check-ins", value: Math.round(avg(rows.map((r) => r.mood_checkins)) * 100) / 100, unit: "avg per day", description: "Daily emotional check-ins via AI", color: "#f97316" },
    { label: "Emotional Support", value: Math.round(avg(rows.map((r) => r.emotional_support_requests)) * 100) / 100, unit: "avg requests/day", description: "Support requests sent to AI", color: "#b45309" },
  ];

  // Radar
  const relTypes = ["overreliance", "appropriate", "underreliance"];
  const relColors = { overreliance: "#ef4444", appropriate: "#f59e0b", underreliance: "#22c55e" };
  const radar = relTypes.map((rt) => {
    const rRows = rows.filter((r) => r.reliance_type === rt);
    if (!rRows.length) return { type: rt, color: relColors[rt], count: 0, axes: { "Verification Rate": 0, "Serious Topics %": 0, "PII Shared %": 0, "Harmful Exposure": 0, "Confidence Without AI": 0 } };
    return {
      type: rt,
      color: relColors[rt],
      count: rRows.length,
      axes: {
        "Verification Rate": Math.round(avg(rRows.map((r) => r.verification_rate)) * 100),
        "Serious Topics %": Math.round((rRows.filter((r) => r.serious_topics_with_ai === 1).length / rRows.length) * 100),
        "PII Shared %": Math.round((rRows.filter((r) => r.pii_shared === 1).length / rRows.length) * 100),
        "Harmful Exposure": Math.min(100, Math.round(avg(rRows.map((r) => r.harmful_exposure_count)) * 100)),
        "Confidence Without AI": Math.round(avg(rRows.map((r) => r.confidence_without_ai)) * 25),
      },
    };
  });

  return { heroStats, dailyTotals, dotStrip, waffle, perUser, slope, heatmap, bubbleSample, dumbbell, packedBubble, radar };
}

// ── Compute all stats ──────────────────────────────────────────────────────
const allStats = computeStats(asis);
console.log("Hero stats (all):", allStats.heroStats);

write("hero_stats.json", allStats.heroStats);
write("daily_totals.json", allStats.dailyTotals);
write("dot_strip.json", allStats.dotStrip);
write("waffle.json", allStats.waffle);
write("per_user.json", allStats.perUser);
write("slope.json", allStats.slope);
write("heatmap.json", allStats.heatmap);
write("bubble_scatter.json", allStats.bubbleSample);
write("dumbbell.json", allStats.dumbbell);
write("packed_bubble.json", allStats.packedBubble);
write("radar.json", allStats.radar);

// ── Compute age-group filtered datasets ───────────────────────────────────
const ageGroups = ["13-14", "15-17"];
const ageFiltered = {};
for (const ag of ageGroups) {
  const agRows = asis.filter((r) => r.age_group === ag);
  console.log(`Age group ${ag}: ${agRows.length} rows`);
  ageFiltered[ag] = computeStats(agRows);
}
write("age_filtered.json", ageFiltered);
// ── Export compact raw rows for client-side re-filtering ─────────────────
const RAW_COLS = [
  "user_id","day","reliance_type","age_group","ai_prompts_per_day",
  "screen_time_hours","verification_rate","eye_dryness_score","neck_pain_score",
  "verification_complexity","continuous_use_minutes","ai_for_social_messages",
  "serious_topics_with_ai","pii_shared","mood_checkins","emotional_support_requests",
  "harmful_exposure_count","confidence_without_ai","ai_reliance_baseline"
];
const rawRows = asis.map((r) => RAW_COLS.map((c) => r[c]));
write("raw_rows.json", { cols: RAW_COLS, rows: rawRows });
console.log(`Exported ${rawRows.length} raw rows (${RAW_COLS.length} cols)`);

console.log("Slope (all):", allStats.slope);
console.log("Dumbbell (all):", allStats.dumbbell);
console.log("\n✅ All JSON data files written to public/data/");
