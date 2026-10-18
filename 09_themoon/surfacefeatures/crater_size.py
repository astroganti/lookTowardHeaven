import math

def calculate_lunar_crater(impactor_diameter_m, velocity_m_s, angle_deg, 
                           density_impactor=3000, density_target=2800):
    """
    Calculates the transient and final crater diameter on the Moon 
    based on Pi-group scaling laws.
    
    Parameters:
    - impactor_diameter_m: Diameter of the asteroid/meteoroid in meters
    - velocity_m_s: Impact velocity in meters per second
    - angle_deg: Impact angle in degrees (90 is vertical)
    - density_impactor: Density of the impactor in kg/m^3 (default: 3000 for stony)
    - density_target: Density of lunar crust in kg/m^3 (default: 2800)
    
    Returns:
    - transient_diameter_km, final_diameter_km
    """
    
    # Lunar surface gravity (m/s^2)
    g = 1.62 
    
    # Convert angle to radians for math.sin()
    angle_rad = math.radians(angle_deg)
    
    # Pi-group scaling law for transient crater diameter (D_tc)
    # D_tc = 1.161 * (rho_i/rho_t)^0.33 * d^0.78 * v^0.44 * g^-0.22 * sin(theta)^0.33
    
    density_ratio = (density_impactor / density_target) ** (1/3)
    d_component = impactor_diameter_m ** 0.78
    v_component = velocity_m_s ** 0.44
    g_component = g ** -0.22
    angle_component = math.sin(angle_rad) ** (1/3)
    
    # Calculate transient crater diameter in meters
    d_tc_m = 1.161 * density_ratio * d_component * v_component * g_component * angle_component
    
    # Convert to kilometers
    d_tc_km = d_tc_m / 1000
    
    # Final Crater Diameter (D_final)
    # For complex craters, gravitational slumping widens the rim by ~20%
    d_final_km = d_tc_km * 1.20 
    
    return d_tc_km, d_final_km

# ==========================================
# DEFAULT EXAMPLE: TYCHO CRATER FORMATION
# ==========================================
if __name__ == "__main__":
    print("--- Lunar Crater Scaling Calculator ---")
    print("Simulating the formation of Tycho Crater...\n")
    
    # Estimated parameters for the Tycho impactor
    tycho_impactor_d = 8500  # 8.5 km asteroid
    tycho_velocity = 18000   # 18 km/s
    tycho_angle = 45         # 45 degree impact angle
    
    transient, final = calculate_lunar_crater(
        impactor_diameter_m=tycho_impactor_d,
        velocity_m_s=tycho_velocity,
        angle_deg=tycho_angle
    )
    
    # Print Results
    print(f"Impactor Diameter: {tycho_impactor_d / 1000:.1f} km")
    print(f"Impact Velocity:   {tycho_velocity / 1000:.1f} km/s")
    print(f"Impact Angle:      {tycho_angle}°")
    print("-" * 35)
    print(f"Calculated Transient Diameter: {transient:.1f} km")
    print(f"Calculated Final Rim Diameter: {final:.1f} km")
    print("-" * 35)
    print("Actual Tycho Crater Diameter:  ~85.0 km")
