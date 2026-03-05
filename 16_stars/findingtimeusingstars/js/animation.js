// Animation system for time-lapse visualization
import { CONFIG } from './config.js';

class AnimationController {
  constructor() {
    this.isPlaying = false;
    this.speedMultiplier = CONFIG.ANIMATION_SPEEDS[CONFIG.DEFAULT_SPEED_INDEX];
    this.simulationTime = new Date();
    this.lastFrameTime = null;
    this.animationFrameId = null;
    this.updateCallback = null;
  }

  /**
   * Set the update callback function
   * @param {Function} callback - Function to call on each frame
   */
  setUpdateCallback(callback) {
    this.updateCallback = callback;
  }

  /**
   * Set simulation time
   * @param {Date} date - New simulation time
   */
  setTime(date) {
    this.simulationTime = new Date(date);
    if (this.updateCallback) {
      this.updateCallback(this.simulationTime);
    }
  }

  /**
   * Get current simulation time
   * @returns {Date}
   */
  getTime() {
    return new Date(this.simulationTime);
  }

  /**
   * Set animation speed
   * @param {number} multiplier - Speed multiplier
   */
  setSpeed(multiplier) {
    this.speedMultiplier = multiplier;
  }

  /**
   * Get current speed multiplier
   * @returns {number}
   */
  getSpeed() {
    return this.speedMultiplier;
  }

  /**
   * Animation loop
   */
  animate(currentTime) {
    if (!this.isPlaying) {
      this.lastFrameTime = null;
      return;
    }

    if (this.lastFrameTime !== null) {
      // Calculate elapsed real time in milliseconds
      const deltaRealTime = currentTime - this.lastFrameTime;

      // Apply speed multiplier to get simulated time delta
      const deltaSimTime = deltaRealTime * this.speedMultiplier;

      // Update simulation time
      this.simulationTime = new Date(this.simulationTime.getTime() + deltaSimTime);

      // Call update callback
      if (this.updateCallback) {
        this.updateCallback(this.simulationTime);
      }
    }

    this.lastFrameTime = currentTime;
    this.animationFrameId = requestAnimationFrame(t => this.animate(t));
  }

  /**
   * Start animation
   */
  play() {
    if (!this.isPlaying) {
      this.isPlaying = true;
      this.lastFrameTime = null;
      this.animationFrameId = requestAnimationFrame(t => this.animate(t));
    }
  }

  /**
   * Pause animation
   */
  pause() {
    this.isPlaying = false;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    this.lastFrameTime = null;
  }

  /**
   * Toggle play/pause
   */
  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  /**
   * Reset to current real time
   */
  reset() {
    this.pause();
    this.simulationTime = new Date();
    if (this.updateCallback) {
      this.updateCallback(this.simulationTime);
    }
  }

  /**
   * Step forward by specified amount
   * @param {number} milliseconds - Amount to step forward
   */
  stepForward(milliseconds) {
    this.simulationTime = new Date(this.simulationTime.getTime() + milliseconds);
    if (this.updateCallback) {
      this.updateCallback(this.simulationTime);
    }
  }

  /**
   * Step backward by specified amount
   * @param {number} milliseconds - Amount to step backward
   */
  stepBackward(milliseconds) {
    this.simulationTime = new Date(this.simulationTime.getTime() - milliseconds);
    if (this.updateCallback) {
      this.updateCallback(this.simulationTime);
    }
  }

  /**
   * Check if animation is playing
   * @returns {boolean}
   */
  isAnimating() {
    return this.isPlaying;
  }
}

// Create singleton instance
export const animationController = new AnimationController();
