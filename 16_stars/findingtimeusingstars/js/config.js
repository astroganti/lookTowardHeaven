// Configuration constants for Big Dipper Clock
export const CONFIG = {
  // Default location (Tel Aviv, Israel)
  DEFAULT_LATITUDE: 32.0853,
  DEFAULT_LONGITUDE: 34.7818,
  DEFAULT_LOCATION_NAME: "Tel Aviv, Israel",

  // Canvas settings
  CANVAS_WIDTH: 800,
  CANVAS_HEIGHT: 800,

  // Color scheme (dark theme)
  BACKGROUND_COLOR: '#000814',
  HORIZON_COLOR: '#1b263b',
  STAR_COLOR_ABOVE: '#ffffff',
  STAR_COLOR_BELOW: '#4a4a4a',  // Dimmed for below horizon

  // Constellation colors
  BIG_DIPPER_COLOR: '#ffd60a',
  CASSIOPEIA_COLOR: '#00b4d8',
  POLARIS_COLOR: '#e63946',

  // Cardinal direction colors
  CARDINAL_COLOR: '#415a77',

  // Animation settings
  // Speeds: 2min, 1min, 30sec, 15sec for full day rotation
  ANIMATION_SPEEDS: [720, 1440, 2880, 5760],  // Real-time multipliers
  DEFAULT_SPEED_INDEX: 2,  // 2880x = 30 seconds per day

  // UI settings
  UPDATE_DEBOUNCE_MS: 100,

  // Star rendering
  MIN_STAR_SIZE: 2,
  MAX_STAR_SIZE: 8,
  POLARIS_SIZE: 10
};
