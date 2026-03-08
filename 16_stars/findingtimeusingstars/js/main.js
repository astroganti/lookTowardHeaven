// Main application controller
console.log('main.js loading...');
import { CONFIG } from './config.js';
import {
  loadStarData,
  getAllStarPositions,
  getLocalSiderealTime,
  formatSiderealTime
} from './astronomy.js';
import { initCanvas, render } from './visualization.js';
import {
  getDefaultLocation,
  getGPSLocation,
  parseLocationInput
} from './location.js';
import { animationController } from './animation.js';

// Application state
const state = {
  stars: null,
  constellations: null,
  location: null,
  currentTime: new Date(),
  showBigDipper: true,
  showCassiopeia: true,
  showBelowHorizon: false,
  // Manual rotation state
  rotationOffset: 0, // Total rotation in degrees
  baseTime: new Date(), // Reference time before rotation
  isRotating: false, // Is user currently rotating
  dragStartAngle: null, // Angle where drag started
  lastMouseAngle: null // Last mouse angle during drag
};

// DOM elements
let canvas;
let dateInput;
let timeInput;
let locationInput;
let locationNameDisplay;
let lstDisplay;
let gpsButton;
let showBelowHorizonCheckbox;
let showCassiopeiaCheckbox;
let showBigDipperCheckbox;
let playPauseButton;
let speedSlider;
let speedDisplay;
let resetButton;
let stepForwardButton;
let stepBackwardButton;
let loadingIndicator;
let rotateClockwiseButton;
let rotateCounterClockwiseButton;
let timeOffsetDisplay;

/**
 * Initialize the application
 */
async function init() {
  console.log('init() starting...');
  try {
    showLoading(true);

    // Get DOM elements
    canvas = document.getElementById('skyCanvas');
    dateInput = document.getElementById('dateInput');
    timeInput = document.getElementById('timeInput');
    locationInput = document.getElementById('locationInput');
    locationNameDisplay = document.getElementById('locationName');
    lstDisplay = document.getElementById('lstDisplay');
    gpsButton = document.getElementById('gpsButton');
    showBelowHorizonCheckbox = document.getElementById('showBelowHorizon');
    showCassiopeiaCheckbox = document.getElementById('showCassiopeia');
    showBigDipperCheckbox = document.getElementById('showBigDipper');
    playPauseButton = document.getElementById('playPauseButton');
    speedSlider = document.getElementById('speedSlider');
    speedDisplay = document.getElementById('speedDisplay');
    resetButton = document.getElementById('resetButton');
    stepForwardButton = document.getElementById('stepForward');
    stepBackwardButton = document.getElementById('stepBackward');
    loadingIndicator = document.getElementById('loading');
    rotateClockwiseButton = document.getElementById('rotateClockwise');
    rotateCounterClockwiseButton = document.getElementById('rotateCounterClockwise');
    timeOffsetDisplay = document.getElementById('timeOffset');

    // Initialize canvas
    initCanvas(canvas);
    canvas.style.cursor = 'grab'; // Enable drag cursor

    // Initialize base time for rotation
    state.baseTime = new Date(state.currentTime);

    // Load star data
    const data = await loadStarData();
    state.stars = data.stars;
    state.constellations = data.constellations;

    // Get default location
    state.location = getDefaultLocation();
    updateLocationDisplay();

    // Initialize time inputs with current time
    updateTimeInputs(state.currentTime);

    // Set up animation controller
    animationController.setUpdateCallback(onAnimationUpdate);

    // Initialize speed display
    const initialSpeed = CONFIG.ANIMATION_SPEEDS[CONFIG.DEFAULT_SPEED_INDEX];
    speedDisplay.textContent = `${initialSpeed}x`;

    // Initialize time offset display
    try {
      console.log('Initializing time offset display...');
      updateTimeOffsetDisplay();
      console.log('Time offset display initialized');
    } catch (err) {
      console.error('Error initializing time offset display:', err);
    }

    // Set up event listeners
    console.log('Setting up event listeners...');
    setupEventListeners();
    console.log('Event listeners set up');

    // Initial render
    console.log('Initial render...');
    updateVisualization();

    showLoading(false);
    console.log('init() completed successfully!');
  } catch (error) {
    console.error('Initialization error:', error);
    showError('Failed to initialize application. Please refresh the page.');
  }
}

/**
 * Set up event listeners
 */
function setupEventListeners() {
  // Date/time inputs
  dateInput.addEventListener('change', onDateTimeChange);
  timeInput.addEventListener('change', onDateTimeChange);

  // Location input
  locationInput.addEventListener('change', onLocationChange);

  // GPS button
  gpsButton.addEventListener('click', onGPSButtonClick);

  // Display toggles
  showBelowHorizonCheckbox.addEventListener('change', onToggleChange);
  showCassiopeiaCheckbox.addEventListener('change', onToggleChange);
  showBigDipperCheckbox.addEventListener('change', onToggleChange);

  // Animation controls
  playPauseButton.addEventListener('click', onPlayPauseClick);
  speedSlider.addEventListener('input', onSpeedChange);
  resetButton.addEventListener('click', onResetClick);
  stepForwardButton.addEventListener('click', () => onStepClick(1));
  stepBackwardButton.addEventListener('click', () => onStepClick(-1));

  // Manual rotation controls
  rotateClockwiseButton.addEventListener('click', () => onRotateButtonClick(-15)); // -15° = back in time
  rotateCounterClockwiseButton.addEventListener('click', () => onRotateButtonClick(15)); // +15° = forward in time

  // Canvas mouse events for dragging
  canvas.addEventListener('mousedown', onCanvasMouseDown);
  canvas.addEventListener('mousemove', onCanvasMouseMove);
  canvas.addEventListener('mouseup', onCanvasMouseUp);
  canvas.addEventListener('mouseleave', onCanvasMouseUp);
}

/**
 * Update time inputs to reflect given date
 */
function updateTimeInputs(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  dateInput.value = `${year}-${month}-${day}`;
  timeInput.value = `${hours}:${minutes}`;
}

/**
 * Get date from inputs
 */
function getDateFromInputs() {
  const dateValue = dateInput.value;
  const timeValue = timeInput.value;

  if (!dateValue || !timeValue) {
    return new Date();
  }

  const [year, month, day] = dateValue.split('-').map(Number);
  const [hours, minutes] = timeValue.split(':').map(Number);

  return new Date(year, month - 1, day, hours, minutes);
}

/**
 * Update location display
 */
function updateLocationDisplay() {
  if (state.location) {
    locationNameDisplay.textContent = state.location.name;
    locationInput.value = `${state.location.latitude.toFixed(4)}, ${state.location.longitude.toFixed(4)}`;
  }
}

/**
 * Update visualization
 */
function updateVisualization() {
  if (!state.stars || !state.constellations || !state.location) {
    return;
  }

  // Get star positions
  const starPositions = getAllStarPositions(
    state.stars,
    state.location.latitude,
    state.location.longitude,
    state.currentTime
  );

  // Render
  render(starPositions, state.constellations, {
    showBigDipper: state.showBigDipper,
    showCassiopeia: state.showCassiopeia,
    showBelowHorizon: state.showBelowHorizon
  });

  // Update LST display
  const lst = getLocalSiderealTime(state.currentTime, state.location.longitude);
  lstDisplay.textContent = formatSiderealTime(lst);
}

/**
 * Handle date/time input change
 */
function onDateTimeChange() {
  animationController.pause();
  state.currentTime = getDateFromInputs();
  state.baseTime = new Date(state.currentTime);
  state.rotationOffset = 0; // Reset rotation when time is manually changed
  animationController.setTime(state.currentTime);
  updateVisualization();
  updatePlayPauseButton();
  updateTimeOffsetDisplay();
}

/**
 * Handle location input change
 */
function onLocationChange() {
  const parsed = parseLocationInput(locationInput.value);
  if (parsed) {
    state.location = parsed;
    updateLocationDisplay();
    updateVisualization();
  } else {
    alert('Invalid location format. Use: latitude, longitude (e.g., 32.0853, 34.7818)');
    updateLocationDisplay(); // Reset to current location
  }
}

/**
 * Handle GPS button click
 */
async function onGPSButtonClick() {
  gpsButton.disabled = true;
  gpsButton.textContent = 'Getting location...';

  try {
    const location = await getGPSLocation();
    state.location = location;
    updateLocationDisplay();
    updateVisualization();
  } catch (error) {
    alert('Could not get GPS location. Using default location.');
  } finally {
    gpsButton.disabled = false;
    gpsButton.textContent = 'Use GPS';
  }
}

/**
 * Handle toggle checkbox change
 */
function onToggleChange(event) {
  const { id, checked } = event.target;

  switch (id) {
    case 'showBelowHorizon':
      state.showBelowHorizon = checked;
      break;
    case 'showCassiopeia':
      state.showCassiopeia = checked;
      break;
    case 'showBigDipper':
      state.showBigDipper = checked;
      break;
  }

  updateVisualization();
}

/**
 * Handle play/pause button click
 */
function onPlayPauseClick() {
  animationController.toggle();
  updatePlayPauseButton();
}

/**
 * Update play/pause button text
 */
function updatePlayPauseButton() {
  playPauseButton.textContent = animationController.isAnimating() ? 'Pause' : 'Play';
}

/**
 * Handle speed slider change
 */
function onSpeedChange() {
  const index = parseInt(speedSlider.value);
  const speed = CONFIG.ANIMATION_SPEEDS[index];
  animationController.setSpeed(speed);
  speedDisplay.textContent = `${speed}x`;
}

/**
 * Handle reset button click
 */
function onResetClick() {
  animationController.reset();
  state.currentTime = animationController.getTime();
  state.baseTime = new Date(state.currentTime);
  state.rotationOffset = 0; // Reset rotation
  updateTimeInputs(state.currentTime);
  updateVisualization();
  updatePlayPauseButton();
  updateTimeOffsetDisplay();
}

/**
 * Handle step buttons
 */
function onStepClick(direction) {
  const step = direction * 60 * 60 * 1000; // 1 hour in milliseconds
  if (direction > 0) {
    animationController.stepForward(step);
  } else {
    animationController.stepBackward(step);
  }
  state.currentTime = animationController.getTime();
  state.baseTime = new Date(state.currentTime);
  state.rotationOffset = 0; // Reset rotation when stepping time
  updateTimeInputs(state.currentTime);
  updateTimeOffsetDisplay();
}

/**
 * Animation update callback
 */
function onAnimationUpdate(date) {
  state.currentTime = date;
  updateTimeInputs(date);
  updateVisualization();
}

/**
 * Show/hide loading indicator
 */
function showLoading(show) {
  if (loadingIndicator) {
    loadingIndicator.style.display = show ? 'block' : 'none';
  }
}

/**
 * Show error message
 */
function showError(message) {
  alert(message);
  showLoading(false);
}

/**
 * Convert rotation angle (degrees) to time offset (milliseconds)
 * Stars complete 360° in one sidereal day (23h 56m = 86164 seconds)
 */
function rotationToTimeOffset(degrees) {
  const SIDEREAL_DAY_MS = 86164000; // 23h 56m in milliseconds
  return (degrees / 360) * SIDEREAL_DAY_MS;
}

/**
 * Apply rotation offset to time
 */
function applyRotationToTime() {
  const timeOffset = rotationToTimeOffset(state.rotationOffset);
  console.log('Applying rotation - offset:', state.rotationOffset, 'deg, time offset:', timeOffset, 'ms');
  state.currentTime = new Date(state.baseTime.getTime() + timeOffset);
  animationController.setTime(state.currentTime);
  updateTimeInputs(state.currentTime);
  updateTimeOffsetDisplay();
  updateVisualization();
}

/**
 * Update time offset display
 */
function updateTimeOffsetDisplay() {
  const timeOffsetMs = rotationToTimeOffset(state.rotationOffset);
  const totalMinutes = Math.round(timeOffsetMs / 60000);
  const hours = Math.floor(Math.abs(totalMinutes) / 60);
  const minutes = Math.abs(totalMinutes) % 60;

  const sign = totalMinutes >= 0 ? '+' : '-';
  timeOffsetDisplay.textContent = `${sign}${hours}h ${minutes}m`;
}

/**
 * Handle rotation button click
 */
function onRotateButtonClick(degrees) {
  console.log('Rotation button clicked, degrees:', degrees);

  // Pause animation
  if (animationController.isAnimating()) {
    animationController.pause();
    updatePlayPauseButton();
  }

  // Update rotation offset
  state.rotationOffset += degrees;
  console.log('New rotation offset:', state.rotationOffset);

  // Apply rotation to time
  applyRotationToTime();
}

/**
 * Get mouse angle relative to canvas center
 */
function getMouseAngle(event) {
  const rect = canvas.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const mouseX = event.clientX - rect.left - centerX;
  const mouseY = event.clientY - rect.top - centerY;

  // Calculate angle in degrees (0° = right, 90° = down, counterclockwise)
  let angle = Math.atan2(mouseY, mouseX) * 180 / Math.PI;
  return angle;
}

/**
 * Handle canvas mouse down (start drag)
 */
function onCanvasMouseDown(event) {
  console.log('Canvas mouse down');
  state.isRotating = true;
  state.dragStartAngle = getMouseAngle(event);
  state.lastMouseAngle = state.dragStartAngle;

  // Pause animation
  if (animationController.isAnimating()) {
    animationController.pause();
    updatePlayPauseButton();
  }

  canvas.style.cursor = 'grabbing';
}

/**
 * Handle canvas mouse move (dragging)
 */
function onCanvasMouseMove(event) {
  if (!state.isRotating) return;

  const currentAngle = getMouseAngle(event);
  const angleDelta = currentAngle - state.lastMouseAngle;

  // Update rotation offset
  // Positive angle = counterclockwise = forward in time
  state.rotationOffset += angleDelta;
  state.lastMouseAngle = currentAngle;

  // Apply rotation to time
  applyRotationToTime();
}

/**
 * Handle canvas mouse up (end drag)
 */
function onCanvasMouseUp(event) {
  if (state.isRotating) {
    state.isRotating = false;
    state.dragStartAngle = null;
    state.lastMouseAngle = null;
    canvas.style.cursor = 'grab';
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
