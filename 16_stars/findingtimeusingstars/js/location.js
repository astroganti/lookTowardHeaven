// Location handling and GPS geolocation
import { CONFIG } from './config.js';

/**
 * Get user's location using GPS geolocation
 * @returns {Promise<Object>} { latitude, longitude, name }
 */
export function getGPSLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported by browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      position => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          name: `${position.coords.latitude.toFixed(4)}°, ${position.coords.longitude.toFixed(4)}°`
        });
      },
      error => {
        console.warn('GPS error:', error);
        reject(error);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  });
}

/**
 * Get default location (Tel Aviv)
 * @returns {Object} { latitude, longitude, name }
 */
export function getDefaultLocation() {
  return {
    latitude: CONFIG.DEFAULT_LATITUDE,
    longitude: CONFIG.DEFAULT_LONGITUDE,
    name: CONFIG.DEFAULT_LOCATION_NAME
  };
}

/**
 * Parse manual location input
 * Accepts formats:
 * - "lat, lon" (e.g., "32.0853, 34.7818")
 * - "lat lon" (e.g., "32.0853 34.7818")
 * @param {string} input - Location string
 * @returns {Object|null} { latitude, longitude, name } or null if invalid
 */
export function parseLocationInput(input) {
  if (!input || typeof input !== 'string') {
    return null;
  }

  // Remove extra whitespace
  input = input.trim();

  // Try to parse as coordinates
  const coordRegex = /^(-?\d+\.?\d*)[,\s]+(-?\d+\.?\d*)$/;
  const match = input.match(coordRegex);

  if (match) {
    const latitude = parseFloat(match[1]);
    const longitude = parseFloat(match[2]);

    // Validate ranges
    if (latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180) {
      return {
        latitude,
        longitude,
        name: `${latitude.toFixed(4)}°, ${longitude.toFixed(4)}°`
      };
    }
  }

  return null;
}

/**
 * Get location with GPS fallback to default
 * @returns {Promise<Object>} { latitude, longitude, name }
 */
export async function getLocationWithFallback() {
  try {
    return await getGPSLocation();
  } catch (error) {
    console.log('Using default location:', error.message);
    return getDefaultLocation();
  }
}
