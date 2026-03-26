import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import os

# Set working directory to /home/madhu/Arjun
os.chdir('/home/madhu/Arjun')

# 1. Generate Synthetic Data
np.random.seed(42)
dates = pd.date_range(start='2024-09-01', periods=84, freq='D') # 12 weeks of Fall Semester
days = np.arange(84)

# Setup: AI adoption grows steadily
total_interactions = 500 + (days * 25) + np.random.normal(0, 50, 84)
total_interactions = np.maximum(total_interactions, 0).astype(int)

# Conflict 1: Verification drops as volume increases (Automation Bias)
# Starts at ~65% at beginning of semester, drops to ~15%
base_verification = 0.65 - (days * 0.006) + np.random.normal(0, 0.02, 84)
verification_rate = np.clip(base_verification, 0.12, 0.70)

# Conflict 2: Physical Strain spikes as session duration crosses 120 mins
# Session duration grows from ~40 mins to ~150 mins
session_duration = 40 + (days * 1.3) + np.random.normal(0, 5, 84)

# Strain spikes exponentially after 120 minutes of continuous screen time
strain_base = np.where(session_duration > 120, (session_duration - 120)**1.5, session_duration * 0.1)
strain_cases = strain_base + np.random.normal(0, 3, 84)
strain_cases = np.clip(strain_cases, 0, 100).astype(int)

# Create DataFrame
df = pd.DataFrame({
    'Date': dates,
    'Total_Interactions': total_interactions,
    'Avg_Session_Duration_Min': np.round(session_duration, 1),
    'Verification_Rate': np.round(verification_rate, 3),
    'Reported_Strain_Cases': strain_cases
})

# Save to CSV
csv_path = 'eastbrook_dataset_1_asis.csv'
df.to_csv(csv_path, index=False)
print(f"Dataset generated and saved to {csv_path}")


# 2. Generate High Data-to-Ink Ratio Charts (for the 3-minute presentation)

plt.style.use('default') # Reset any previous styles

def style_chart(ax, headline):
    """Applies SLU's strict high data-to-ink ratio rules"""
    ax.spines['top'].set_visible(False)
    ax.spines['right'].set_visible(False)
    ax.spines['left'].set_visible(False)
    ax.grid(False) # Ensure no gridlines
    
    # Use actionable headlines instead of generic titles
    ax.set_title(headline, loc='left', fontsize=14, fontweight='bold', pad=20, color='#1f2937')
    ax.tick_params(left=False, color='#6b7280') # No ticks on Y axis
    ax.tick_params(axis='x', colors='#6b7280')
    ax.tick_params(axis='y', colors='#6b7280')
    
    # Format x-axis dates minimally
    import matplotlib.dates as mdates
    ax.xaxis.set_major_formatter(mdates.DateFormatter('%b %Y'))
    ax.xaxis.set_major_locator(mdates.MonthLocator())

# Chart 1: Setup
fig, ax = plt.subplots(figsize=(10, 5))
ax.plot(df['Date'], df['Total_Interactions'], color='#3b82f6', linewidth=3)
style_chart(ax, "Setup: Students are highly engaged with AI assistants for daily coursework.")
plt.ylabel("Total Daily AI Interactions", color='#6b7280', fontweight='bold')
plt.tight_layout()
plt.savefig('presentation_chart1_setup.png', dpi=300, bbox_inches='tight')
plt.close()

# Chart 2: Conflict 1 (Cognitive)
fig, ax = plt.subplots(figsize=(10, 5))
# Plotting as percentage
ax.plot(df['Date'], df['Verification_Rate']*100, color='#ef4444', linewidth=3)
style_chart(ax, "Conflict: As usage increases, independent fact-checking plummets to critical lows.")
plt.ylabel("Independent Verification Rate (%)", color='#6b7280', fontweight='bold')
plt.ylim(0, 80) # Lock y-axis from 0 to 80%
plt.tight_layout()
plt.savefig('presentation_chart2_conflict1.png', dpi=300, bbox_inches='tight')
plt.close()

# Chart 3: Conflict 2 (Physical)
fig, ax = plt.subplots(figsize=(10, 5))
ax.plot(df['Date'], df['Reported_Strain_Cases'], color='#f59e0b', linewidth=3)
style_chart(ax, "Conflict: Sustained unmoderated usage triggers a spike in severe eye and neck strain.")
plt.ylabel("Daily Reported Strain Cases", color='#6b7280', fontweight='bold')
plt.tight_layout()
plt.savefig('presentation_chart3_conflict2.png', dpi=300, bbox_inches='tight')
plt.close()

print("High Data-to-Ink ratio charts generated successfully.")
