import pandas as pd
import matplotlib.pyplot as plt
import os

os.chdir('/home/madhu/Arjun')

# 1. Load original data
df = pd.read_csv('synthetic_eastbrook_user_day.csv')

# 2. Filter for AS-IS phase (only the problem state, no solutions)
asis_df = df[df['phase'] == 'AS-IS'].copy()

# Save the pure AS-IS data to new CSV for Assignment 1.8
out_csv = 'dataset_1_extracted_asis.csv'
asis_df.to_csv(out_csv, index=False)
print(f"Extracted {len(asis_df)} rows of AS-IS data to {out_csv}")

# 3. Aggregate by day for plotting
daily = asis_df.groupby('day').agg({
    'ai_prompts_per_day': 'sum',
    'verification_rate': 'mean',
    'eye_dryness_score': 'mean',
    'neck_pain_score': 'mean'
}).reset_index()

# 4. Plotting functions (SLU High Data-to-Ink Ratio Rules)
def style_chart(ax, headline):
    """Applies SLU's strict high data-to-ink ratio rules"""
    ax.spines['top'].set_visible(False)
    ax.spines['right'].set_visible(False)
    ax.spines['left'].set_visible(False)
    ax.grid(False) # No gridlines
    
    # Large, bold, actionable headlines
    ax.set_title(headline, loc='left', fontsize=12, fontweight='bold', pad=20, color='#1f2937')
    ax.tick_params(left=False, color='#6b7280') # No ticks on Y axis
    ax.tick_params(axis='x', colors='#6b7280')
    ax.tick_params(axis='y', colors='#6b7280')

days = daily['day']

# Chart 1: Setup (High AI Usage)
fig, ax = plt.subplots(figsize=(9, 4.5))
ax.plot(days, daily['ai_prompts_per_day'], color='#3b82f6', linewidth=3, marker='o')
style_chart(ax, "Setup: Students maintain extremely high daily AI interactions (>14,000 prompts/day).")
plt.ylabel("Total Daily AI Prompts", color='#6b7280', fontweight='bold')
plt.xlabel("Days in observation", color='#6b7280', fontweight='bold')
plt.ylim(0, max(daily['ai_prompts_per_day']) * 1.2)
plt.tight_layout()
plt.savefig('extracted_chart1_setup.png', dpi=300, bbox_inches='tight')
plt.close()

# Chart 2: Conflict 1 (Cognitive Problem)
fig, ax = plt.subplots(figsize=(9, 4.5))
ax.plot(days, daily['verification_rate'] * 100, color='#ef4444', linewidth=3, marker='o')
style_chart(ax, "Conflict: Despite high usage, independent fact-checking remains stagnant at ~56%.")
plt.ylabel("Average Verification Rate (%)", color='#6b7280', fontweight='bold')
plt.xlabel("Days in observation", color='#6b7280', fontweight='bold')
plt.ylim(0, 100) # Lock to 100%
plt.tight_layout()
plt.savefig('extracted_chart2_conflict1.png', dpi=300, bbox_inches='tight')
plt.close()

# Chart 3: Conflict 2 (Physical Problem)
fig, ax = plt.subplots(figsize=(9, 4.5))
ax.plot(days, daily['eye_dryness_score'], color='#f59e0b', linewidth=3, label='Eye Dryness', marker='o')
ax.plot(days, daily['neck_pain_score'], color='#d97706', linewidth=3, label='Neck Pain', marker='s')
style_chart(ax, "Conflict: Sustained unmoderated usage drives severe, persistent physical strain.")
plt.ylabel("Average Strain Severity (0-10)", color='#6b7280', fontweight='bold')
plt.xlabel("Days in observation", color='#6b7280', fontweight='bold')
plt.ylim(0, 10) # Severity out of 10
ax.legend(frameon=False, loc='upper right')
plt.tight_layout()
plt.savefig('extracted_chart3_conflict2.png', dpi=300, bbox_inches='tight')
plt.close()

print("Charts successfully generated.")
