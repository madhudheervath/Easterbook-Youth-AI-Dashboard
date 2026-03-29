# Eastbrook Youth AI Well-Being Dashboard

## Project Purpose

A React + Vite data storytelling dashboard for the Eastbrook Youth AI Well-Being Initiative (Week 7 AS-IS analysis). Professional grid-based analytics dashboard with glassmorphism dark theme, advanced multi-filters, and storytelling narrative woven through 4 themed sections, using 11 advanced visualizations (no bar charts). All data sourced from AS-IS phase (days 1-15) of the synthetic student dataset.

## Key Architecture

- **Framework**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite` plugin) + custom CSS (glassmorphism, dark black theme)
- **Charts**: Recharts (AreaChart, ScatterChart, RadarChart) + custom SVG components
- **Data pipeline**: Node.js prebuild script (`dashboard/scripts/preprocess.cjs`) reads CSV -> writes JSON to `dashboard/public/data/`
- **Port**: 5000 (webview workflow)
- **Data source**: `Arjun/synthetic_eastbrook_user_day.csv` — AS-IS rows only (phase = "AS-IS", days 1-15)
- **CSV path**: Configurable via `CSV_PATH` env var, defaults to `../../Arjun/synthetic_eastbrook_user_day.csv`

## Running the App

The workflow command is: `cd dashboard && npm run dev`

This automatically runs the preprocessing script first, then starts Vite on port 5000.

## File Structure

```
dashboard/
├── scripts/
│   └── preprocess.cjs         # Data pipeline (CSV -> JSON)
├── public/data/               # Pre-computed JSON files (12 files)
│   ├── hero_stats.json
│   ├── daily_totals.json
│   ├── dot_strip.json
│   ├── waffle.json
│   ├── per_user.json
│   ├── slope.json
│   ├── heatmap.json
│   ├── bubble_scatter.json
│   ├── dumbbell.json
│   ├── packed_bubble.json
│   ├── radar.json
│   └── age_filtered.json
├── src/
│   ├── hooks/
│   │   ├── useData.ts         # Data fetching + multi-filter logic (age, reliance, day range, metric focus)
│   │   └── useReveal.ts       # Scroll-reveal IntersectionObserver hook
│   ├── components/
│   │   ├── FilterPanel.tsx    # Advanced multi-filter panel (age, reliance, days, focus)
│   │   ├── KpiCards.tsx       # 4 animated KPI number cards
│   │   ├── GaugeCard.tsx      # Radial gauge with SVG needle
│   │   ├── AreaChart.tsx      # Daily prompt volume area chart
│   │   ├── DotStrip.tsx       # Dot strip plot by reliance level
│   │   ├── WaffleChart.tsx    # Verification rate waffle
│   │   ├── ScatterPlot.tsx    # AI reliance vs verification scatter
│   │   ├── SlopeChart.tsx     # Complexity verification drop
│   │   ├── HeatmapChart.tsx   # Eye dryness by session x day
│   │   ├── BubbleScatter.tsx  # Screen time vs symptoms bubble
│   │   ├── DumbbellChart.tsx  # Short vs long session dumbbell
│   │   ├── PackedBubble.tsx   # Social/emotional packed bubbles
│   │   └── RadarChart.tsx     # Reliance type profiles radar
│   ├── App.tsx                # Dashboard grid layout with sections and filter integration
│   ├── index.css              # Global styles: glassmorphism, dark black theme, scroll-reveal
│   └── main.tsx
├── serve.cjs                  # Production static server (port 5000)
└── package.json
```

## Dashboard Layout

Professional grid-based analytics dashboard with glassmorphism dark theme:
- **Header**: Gradient title + subtitle (Week 7 Analysis, Days 1-15, 400 Students)
- **Filter Panel**: Advanced multi-filter bar with Age Group pills, Reliance Type buttons, Day Range sliders (1-15), Metric Focus selector
- **KPI Row**: 4 glassmorphism cards (14,119 prompts/day, 8.6 hrs, 56% verification, 7.1/10 eye dryness)
- **Gauges**: 3 radial gauges with glow effects (screen time, verification rate, eye dryness)
- **AI Adoption Scale**: Area chart + dot strip plot
- **The Cognitive Divide**: Waffle chart + slope chart + scatter plot with trend line
- **Physical Health Toll**: Heatmap + bubble scatter + dumbbell chart
- **Social & Emotional Landscape**: Packed bubble + radar chart

Each section has a narrative callout providing data-driven storytelling context.

## Visual Design

- **Background**: True dark black (#050505)
- **Cards**: Glassmorphism (backdrop-blur, rgba(255,255,255,0.03) bg, subtle borders)
- **Accents**: Indigo (#6366f1) primary, amber (#f59e0b), red (#ef4444), purple (#a855f7), green (#22c55e)
- **Header**: Gradient text effect, subtle bottom glow line
- **Scroll animations**: Fade-in reveal on scroll via IntersectionObserver
- **Chart interactivity**: Click-to-highlight on scatter/bubble charts, hover tooltips with glassmorphism style, hover state on heatmap cells

## Filter System

- **Age Group**: All / 13-14 / 15-17 (swaps pre-computed dataset bundles)
- **Reliance Type**: All / Over / Appropriate / Under (client-side filter on dotStrip, perUser)
- **Day Range**: Dual sliders 1-15 (filters dailyTotals, heatmap)
- **Metric Focus**: All / Cognitive / Physical / Social (shows/hides dashboard sections)

## Data Notes

- Dataset: 12,000 rows (400 students x 30 days), AS-IS rows = 6,000 (days 1-15)
- Data is synthetic, modelled on 18 peer-reviewed studies
- All visualizations use ONLY AS-IS phase data — no TO-BE or intervention comparisons
- Age group filter updates ALL charts live via precomputed age_filtered.json
- Chart layouts use deterministic positioning (seeded RNG) for visual stability

## MVP Prototype (Separate App)

A standalone light-themed React app demonstrating the proposed TO-BE intervention platform.

- **Location**: `prototype/` directory (completely separate from dashboard)
- **Port**: 3001
- **Workflow**: "Start prototype" (`cd prototype && npm run dev`)
- **Theme**: Light blue/white (--navy: #1E3A5F, --accent: #3B82F6)
- **Dependencies**: react, react-dom, react-router-dom, recharts (own package.json)

### Pages
1. **Landing** (`/`) — Hero, 3 feature cards, 5-step pipeline diagram, KPI stats, explore cards
2. **Student Portal** (`/student`) — Two tabs: Session Logger (form with live risk scoring) and Training Program (5 interactive modules + certificate)
3. **Educator Console** (`/educator`) — 15-student roster, color-coded risk, nudge modal with 3 templates, 7-day trend chart
4. **Analytics Dashboard** (`/dashboard`) — AS-IS analysis with 7 interactive charts across 3 sections (Cognitive, Physical, Social), 5 KPI tiles, time-range & focus filters, at-risk student table, Key Insights panel with academic citations
5. **Data Pipeline** (`/pipeline`) — Animated 5-stage pipeline demo with sample JSON at each stage
6. **RACI Matrix** (`/matrix`) — Responsibility matrix table, narrative, project timeline

### Dashboard Data Sources (All from real dataset)
- KPIs: 14,119 prompts, 8.6 hrs, 56% verification, 7.1/10 eye dryness, 152 at-risk (from hero_stats.json)
- Daily data: 15-day series from daily_totals.json
- Verification by complexity: Low 66%, Med 54%, High 40% (from slope.json)
- Reliance distribution: 38% over / 42% appropriate / 20% under (prototype TO-BE model)
- Physical symptoms: Eye dryness 2.39 (short) to 8.39 (long sessions) (from dumbbell.json)
- Social behaviors: 37% social messaging, 28.6% serious topics, 13% PII (from packed_bubble.json)
- Behavioral radar: 5-axis comparison by reliance type (from radar.json)

### Prototype File Structure
```
prototype/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── components/
│   │   └── ProtoLayout.tsx    # Sticky navbar + floating help panel
│   └── pages/
│       ├── Landing.tsx
│       ├── Student.tsx
│       ├── Educator.tsx
│       ├── Dashboard.tsx
│       ├── Pipeline.tsx
│       └── Matrix.tsx
```

## User Preferences

- Week 7 = AS-IS only, no TO-BE data anywhere in the dashboard
- No bar charts — only advanced visualizations
- Dark black theme (#050505) with glassmorphism cards
- Professional grid dashboard layout (reference: Financial Management dashboard style)
- Telugu/English bilingual user
