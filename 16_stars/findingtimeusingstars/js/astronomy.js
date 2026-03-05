// Astronomy calculations for Big Dipper Clock
// Note: Astronomy Engine is loaded as a global via script tag in index.html
// Access it via window.Astronomy

let starsData = null;
let constellationsData = null;

/**
 * Load star and constellation data from JSON files
 */
export async function loadStarData() {
  if (starsData && constellationsData) {
    return { stars: starsData, constellations: constellationsData };
  }

  try {
    const [starsResponse, constellationsResponse] = await Promise.all([
      fetch('./data/stars.json'),
      fetch('./data/constellations.json')
    ]);

    const starsJson = await starsResponse.json();
    const constellationsJson = await constellationsResponse.json();

    starsData = starsJson.stars;
    constellationsData = constellationsJson.constellations;

    return { stars: starsData, constellations: constellationsData };
  } catch (error) {
    console.error('Error loading star data:', error);
    throw error;
  }
}

/**
 * Convert Right Ascension and Declination to Altitude and Azimuth
 * @param {number} ra - Right Ascension in degrees
 * @param {number} dec - Declination in degrees
 * @param {number} latitude - Observer latitude in degrees
 * @param {number} longitude - Observer longitude in degrees
 * @param {Date} date - Date and time for calculation
 * @returns {Object} { altitude, azimuth } in degrees
 */
export function getHorizontalCoordinates(ra, dec, latitude, longitude, date) {
  const observer = new window.Astronomy.Observer(latitude, longitude, 0);

  // Convert RA from degrees to hours (Astronomy Engine expects hours)
  const raHours = ra / 15.0;

  // Calculate horizontal coordinates
  // Horizon(date, observer, ra_hours, dec_degrees, refraction)
  const hor = window.Astronomy.Horizon(date, observer, raHours, dec, 'normal');

  return {
    altitude: hor.altitude,
    azimuth: hor.azimuth
  };
}

/**
 * Calculate Local Sidereal Time
 * @param {Date} date - Date and time for calculation
 * @param {number} longitude - Observer longitude in degrees
 * @returns {number} Local Sidereal Time in hours (0-24)
 */
export function getLocalSiderealTime(date, longitude) {
  const gst = window.Astronomy.SiderealTime(date);
  const lst = (gst + longitude / 15.0) % 24;
  return lst < 0 ? lst + 24 : lst;
}

/**
 * Check if a star is above the horizon
 * @param {number} altitude - Altitude in degrees
 * @returns {boolean} True if above horizon
 */
export function isAboveHorizon(altitude) {
  return altitude > 0;
}

/**
 * Format sidereal time as HH:MM:SS
 * @param {number} lst - Local Sidereal Time in hours
 * @returns {string} Formatted time string
 */
export function formatSiderealTime(lst) {
  const hours = Math.floor(lst);
  const minutes = Math.floor((lst - hours) * 60);
  const seconds = Math.floor(((lst - hours) * 60 - minutes) * 60);

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * Get all star positions for a given time and location
 * @param {Array} stars - Array of star objects
 * @param {number} latitude - Observer latitude
 * @param {number} longitude - Observer longitude
 * @param {Date} date - Date and time
 * @returns {Array} Array of star positions with horizontal coordinates
 */
export function getAllStarPositions(stars, latitude, longitude, date) {
  return stars.map(star => {
    const coords = getHorizontalCoordinates(star.ra, star.dec, latitude, longitude, date);
    return {
      ...star,
      altitude: coords.altitude,
      azimuth: coords.azimuth,
      isVisible: isAboveHorizon(coords.altitude)
    };
  });
}
