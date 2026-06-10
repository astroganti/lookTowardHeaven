import matplotlib.pyplot as plt
import numpy as np

# Set up the figure and axis
fig, ax = plt.subplots(figsize=(12, 12), subplot_kw=dict(projection="polar"))
ax.set_aspect('equal')

# Define the number of segments, inner and outer radius of the torus, and angle step
num_segments = 16
inner_radius = 0.7  # Makes segments narrower
outer_radius = 1.0
angle_step = 2 * np.pi / num_segments
color_map = plt.cm.Blues

# Create the torus with a seamless gradient in 16 segments of blue hues
for i in range(num_segments):
    theta_start = i * angle_step
    color_value = i / num_segments  # Color gradient from light to dark blue
    ax.bar(
        x=theta_start,
        height=outer_radius - inner_radius,
        width=angle_step,
        bottom=inner_radius,
        color=color_map(color_value),
        edgecolor="none"  # No dividing lines
    )

    # Calculate the position and label each segment from 1 to 16
    text_angle = theta_start + angle_step / 2 -0.2 # Place number in the middle of each segment
    ax.text(
        text_angle,
        inner_radius + (outer_radius - inner_radius) / 2,
        str(i + 1),  # Number each segment
        ha='center',
        va='center',
        color="white" if color_value > 0.5 else "black",  # Text contrast
        fontsize=12,
        fontweight="bold"
    )

# Remove gridlines and ticks
ax.set_yticklabels([])
ax.set_xticks([])
ax.grid(False)

# Save and display the plot
plt.savefig('cyanometer.png', dpi=200, bbox_inches='tight')
plt.show()
