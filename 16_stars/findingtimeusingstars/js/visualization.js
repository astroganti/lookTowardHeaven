// Visualization and rendering for Big Dipper Clock
import { CONFIG } from './config.js';

let canvas = null;
let ctx = null;

/**
 * Initialize the canvas and context
 * @param {HTMLCanvasElement} canvasElement - The canvas element
 */
export function initCanvas(canvasElement) {
  canvas = canvasElement;
  ctx = canvas.getContext('2d');

  // Set canvas size
  canvas.width = CONFIG.CANVAS_WIDTH;
  canvas.height = CONFIG.CANVAS_HEIGHT;

  return ctx;
}

/**
 * Calculate angular distance between two points on celestial sphere
 * @param {number} alt1 - Altitude of point 1 in degrees
 * @param {number} az1 - Azimuth of point 1 in degrees
 * @param {number} alt2 - Altitude of point 2 in degrees
 * @param {number} az2 - Azimuth of point 2 in degrees
 * @returns {number} Angular distance in degrees
 */
function angularDistance(alt1, az1, alt2, az2) {
  const lat1 = alt1 * Math.PI / 180;
  const lon1 = az1 * Math.PI / 180;
  const lat2 = alt2 * Math.PI / 180;
  const lon2 = az2 * Math.PI / 180;

  return Math.acos(
    Math.sin(lat1) * Math.sin(lat2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.cos(lon2 - lon1)
  ) * 180 / Math.PI;
}

/**
 * Calculate position angle from point 1 to point 2
 * @param {number} alt1 - Altitude of point 1 in degrees
 * @param {number} az1 - Azimuth of point 1 in degrees
 * @param {number} alt2 - Altitude of point 2 in degrees
 * @param {number} az2 - Azimuth of point 2 in degrees
 * @returns {number} Position angle in degrees (0=north, 90=east)
 */
function positionAngle(alt1, az1, alt2, az2) {
  const lat1 = alt1 * Math.PI / 180;
  const lon1 = az1 * Math.PI / 180;
  const lat2 = alt2 * Math.PI / 180;
  const lon2 = az2 * Math.PI / 180;

  const y = Math.sin(lon2 - lon1) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) -
            Math.sin(lat1) * Math.cos(lat2) * Math.cos(lon2 - lon1);

  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

/**
 * Convert sky coordinates to canvas coordinates using polar projection centered on celestial pole
 * @param {number} altitude - Star altitude in degrees
 * @param {number} azimuth - Star azimuth in degrees
 * @param {number} poleAlt - North celestial pole altitude (= observer's latitude)
 * @param {number} poleAz - North celestial pole azimuth (always 0° = north)
 * @returns {Object} { x, y } canvas coordinates
 */
export function skyToCanvas(altitude, azimuth, poleAlt, poleAz = 0) {
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const scale = Math.min(canvas.width, canvas.height) / 100; // Pixels per degree

  // Calculate angular distance from north celestial pole
  const distance = angularDistance(poleAlt, poleAz, altitude, azimuth);

  // Calculate position angle from pole to star
  const angle = positionAngle(poleAlt, poleAz, altitude, azimuth);

  // Convert to Cartesian coordinates (angle from north, clockwise)
  // Adjust so north is up, east is right
  const angleRad = (angle - 90) * Math.PI / 180;
  const r = distance * scale;

  const x = centerX + r * Math.cos(angleRad);
  const y = centerY + r * Math.sin(angleRad);

  return { x, y };
}

/**
 * Clear the canvas and draw background
 */
function drawBackground() {
  // Fill with dark background
  ctx.fillStyle = CONFIG.BACKGROUND_COLOR;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw subtle vertical gradient (darker at bottom, lighter at top)
  const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
  gradient.addColorStop(0, CONFIG.BACKGROUND_COLOR);
  gradient.addColorStop(0.5, '#0a1929');
  gradient.addColorStop(1, '#0d1b2a');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

/**
 * Draw horizon line and cardinal directions for "facing north" view
 * @param {number} poleAlt - North celestial pole altitude
 * @param {number} poleAz - North celestial pole azimuth
 */
function drawHorizon(poleAlt, poleAz) {
  const centerX = canvas.width / 2;
  const horizonY = skyToCanvas(0, 0, poleAlt, poleAz).y; // Y position of horizon

  // Draw horizon line
  ctx.beginPath();
  ctx.moveTo(0, horizonY);
  ctx.lineTo(canvas.width, horizonY);
  ctx.strokeStyle = CONFIG.HORIZON_COLOR;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Draw cardinal directions
  ctx.fillStyle = CONFIG.CARDINAL_COLOR;
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  // N, NE, NW labels
  const directions = [
    { label: 'NW', azimuth: 315 },
    { label: 'N', azimuth: 0 },
    { label: 'NE', azimuth: 45 }
  ];

  directions.forEach(dir => {
    const pos = skyToCanvas(0, dir.azimuth, poleAlt, poleAz);
    ctx.fillText(dir.label, pos.x, horizonY + 10);
  });

  // Draw "NORTH" label at top
  ctx.font = 'bold 14px sans-serif';
  ctx.fillStyle = CONFIG.CARDINAL_COLOR;
  ctx.textBaseline = 'bottom';
  ctx.fillText('← WEST    FACING NORTH    EAST →', centerX, 20);
}

/**
 * Calculate star size based on magnitude
 * @param {number} magnitude - Star magnitude
 * @returns {number} Pixel size for star
 */
function getStarSize(magnitude) {
  const size = (6 - magnitude) * 1.5;
  return Math.max(CONFIG.MIN_STAR_SIZE, Math.min(CONFIG.MAX_STAR_SIZE, size));
}

/**
 * Draw a single star
 * @param {Object} star - Star object with position data
 * @param {number} poleAlt - North celestial pole altitude
 * @param {number} poleAz - North celestial pole azimuth
 * @param {boolean} showBelowHorizon - Whether to show stars below horizon
 */
function drawStar(star, poleAlt, poleAz, showBelowHorizon) {
  if (!star.isVisible && !showBelowHorizon) {
    return;
  }

  // For Polaris (reference star), draw at exact canvas center (ignore calculated position)
  let pos;
  if (star.group === 'reference') {
    // Force Polaris at exact center - no shift
    pos = { x: canvas.width / 2, y: canvas.height / 2 };
  } else {
    pos = skyToCanvas(star.altitude, star.azimuth, poleAlt, poleAz);
  }

  const size = star.group === 'reference' ? CONFIG.POLARIS_SIZE : getStarSize(star.magnitude);

  // Determine color
  let color;
  if (star.group === 'reference') {
    color = CONFIG.POLARIS_COLOR;
  } else {
    color = star.isVisible ? CONFIG.STAR_COLOR_ABOVE : CONFIG.STAR_COLOR_BELOW;
  }

  // Draw star
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size / 2, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.globalAlpha = star.isVisible ? 1.0 : 0.3;
  ctx.fill();
  ctx.globalAlpha = 1.0;

  // Draw special marker for Polaris
  if (star.group === 'reference') {
    ctx.strokeStyle = CONFIG.POLARIS_COLOR;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pos.x - size, pos.y);
    ctx.lineTo(pos.x + size, pos.y);
    ctx.moveTo(pos.x, pos.y - size);
    ctx.lineTo(pos.x, pos.y + size);
    ctx.stroke();
  }
}

/**
 * Draw constellation lines
 * @param {Array} constellations - Constellation data
 * @param {Array} starPositions - Star positions with coordinates
 * @param {number} poleAlt - North celestial pole altitude
 * @param {number} poleAz - North celestial pole azimuth
 * @param {boolean} showBigDipper - Whether to show Big Dipper
 * @param {boolean} showCassiopeia - Whether to show Cassiopeia
 * @param {boolean} showBelowHorizon - Whether to show stars below horizon
 */
function drawConstellations(constellations, starPositions, poleAlt, poleAz, showBigDipper, showCassiopeia, showBelowHorizon) {
  const starMap = new Map(starPositions.map(s => [s.id, s]));

  constellations.forEach(constellation => {
    // Check if this constellation should be shown
    if (constellation.group === 'bigDipper' && !showBigDipper) return;
    if (constellation.group === 'cassiopeia' && !showCassiopeia) return;

    // Determine color
    const color = constellation.group === 'bigDipper' ?
      CONFIG.BIG_DIPPER_COLOR : CONFIG.CASSIOPEIA_COLOR;

    ctx.strokeStyle = color;
    ctx.lineWidth = 2;

    constellation.lines.forEach(line => {
      const star1 = starMap.get(line[0]);
      const star2 = starMap.get(line[1]);

      if (!star1 || !star2) return;

      // Skip if both stars are below horizon and we're not showing them
      if (!showBelowHorizon && !star1.isVisible && !star2.isVisible) {
        return;
      }

      const pos1 = skyToCanvas(star1.altitude, star1.azimuth, poleAlt, poleAz);
      const pos2 = skyToCanvas(star2.altitude, star2.azimuth, poleAlt, poleAz);

      // Dim lines if either star is below horizon
      const bothVisible = star1.isVisible && star2.isVisible;
      ctx.globalAlpha = bothVisible ? 0.6 : 0.2;

      ctx.beginPath();
      ctx.moveTo(pos1.x, pos1.y);
      ctx.lineTo(pos2.x, pos2.y);
      ctx.stroke();

      ctx.globalAlpha = 1.0;
    });
  });
}

/**
 * Main render function
 * @param {Array} starPositions - Star positions with horizontal coordinates
 * @param {Array} constellations - Constellation data
 * @param {number} observerLatitude - Observer's latitude in degrees
 * @param {Object} options - Display options
 */
export function render(starPositions, constellations, observerLatitude, options = {}) {
  const {
    showBigDipper = true,
    showCassiopeia = true,
    showBelowHorizon = false
  } = options;

  // Use TRUE north celestial pole position (fixed, no shift)
  // Altitude = observer's latitude (constant for location)
  // Azimuth = 0° (due north, constant)
  const poleAlt = observerLatitude; // Fixed at observer's latitude
  const poleAz = 0; // Fixed due north

  // Clear and draw background
  drawBackground();

  // Draw horizon and cardinal directions
  drawHorizon(poleAlt, poleAz);

  // Draw constellation lines first (so they appear behind stars)
  drawConstellations(constellations, starPositions, poleAlt, poleAz, showBigDipper, showCassiopeia, showBelowHorizon);

  // Draw stars
  starPositions.forEach(star => {
    // Skip if constellation is hidden
    if (star.group === 'bigDipper' && !showBigDipper) return;
    if (star.group === 'cassiopeia' && !showCassiopeia) return;

    drawStar(star, poleAlt, poleAz, showBelowHorizon);
  });
}
