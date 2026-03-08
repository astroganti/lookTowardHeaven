# Manual Rotation Feature - Implementation Summary

## Overview

Added manual rotation capability allowing users to rotate the star field and have the time automatically update to match the rotated view. This enables users to match the simulation to their current observation of the night sky.

## New Features

### 1. Mouse Drag Rotation
- **Click and drag** on the canvas to rotate the star field
- Stars rotate smoothly with mouse movement
- Cursor changes to `grab` when hovering, `grabbing` when dragging
- Animation auto-pauses when dragging starts

### 2. Rotation Buttons
- **↻ CW** (Clockwise) - Rotates 15° clockwise = backward in time
- **↺ CCW** (Counterclockwise) - Rotates 15° counterclockwise = forward in time
- Each click = 15° = 1 hour of time
- Animation auto-pauses when buttons are clicked

### 3. Time Offset Display
- Shows current rotation offset from base time
- Format: "+2h 30m" or "-1h 15m"
- Updates in real-time during rotation
- Located in "Manual Rotation" control group

### 4. Automatic Time Update
- Date and time input fields update automatically as you rotate
- Calculates correct time based on sidereal day (23h 56m)
- Updates both date and time fields if rotation spans multiple days
- Time offset display shows deviation from original time

### 5. Smart Mode Switching
- **Manual rotation** automatically pauses animation
- **Manual time change** (date/time inputs) resets rotation offset
- **Step buttons** (±1 hour) reset rotation offset
- **Reset button** resets both time and rotation

## How It Works

### Rotation to Time Conversion

Stars complete one full rotation in one sidereal day:
- **Sidereal day** = 23h 56m = 86,164 seconds
- **360° rotation** = 86,164 seconds
- **15° rotation** = ~1 hour
- **1° rotation** = ~4 minutes

### Rotation Direction Logic

- **Counterclockwise (↺)** = Stars moving forward = Time advancing
  - User rotates stars CCW by 15°
  - Time advances by ~1 hour
  - Example: 20:00 → 21:00

- **Clockwise (↻)** = Stars moving backward = Time going back
  - User rotates stars CW by 15°
  - Time goes back by ~1 hour
  - Example: 20:00 → 19:00

This matches natural sky motion where stars appear to rotate counterclockwise around Polaris (in Northern Hemisphere).

## User Workflow

### Scenario: Matching Current Sky

1. User looks at actual night sky and sees Big Dipper/Cassiopeia
2. Opens simulation with current date
3. Drags canvas or uses rotation buttons until stars match observed positions
4. Reads time from date/time inputs to see actual current time
5. Time offset display shows how much they rotated

### Example Usage

**Goal:** Find what time it is based on Big Dipper position

1. Set date to today
2. Rotate view until Big Dipper matches what you see in the sky
3. Read the time from the time input field
4. Time offset shows you rotated "+3h 15m" from original time

## Technical Implementation

### Files Modified

1. **index.html**
   - Added "Manual Rotation" control group
   - Added rotation buttons (↻ CW / ↺ CCW)
   - Added time offset display
   - Added instructional text

2. **js/main.js**
   - Added rotation state tracking:
     - `rotationOffset` - Total rotation in degrees
     - `baseTime` - Reference time before rotation
     - `isRotating` - Drag state flag
   - Added mouse event handlers:
     - `onCanvasMouseDown` - Start drag
     - `onCanvasMouseMove` - Update rotation during drag
     - `onCanvasMouseUp` - End drag
   - Added rotation functions:
     - `rotationToTimeOffset()` - Convert degrees to milliseconds
     - `applyRotationToTime()` - Update time based on rotation
     - `updateTimeOffsetDisplay()` - Update offset display
     - `onRotateButtonClick()` - Handle rotation buttons
     - `getMouseAngle()` - Calculate mouse angle from canvas center
   - Updated existing functions:
     - `onDateTimeChange()` - Reset rotation on manual time change
     - `onResetClick()` - Reset rotation with time
     - `onStepClick()` - Reset rotation when stepping time
   - Added canvas cursor styles

### State Management

```javascript
state = {
  // ... existing state ...
  rotationOffset: 0,        // Accumulated rotation in degrees
  baseTime: new Date(),     // Time before any rotation
  isRotating: false,        // Currently dragging?
  dragStartAngle: null,     // Angle where drag started
  lastMouseAngle: null      // Last mouse position angle
}
```

### Key Algorithms

**Rotation to Time:**
```javascript
timeOffset_ms = (degrees / 360) * 86164000
newTime = baseTime + timeOffset_ms
```

**Mouse Angle Calculation:**
```javascript
angle = atan2(mouseY - centerY, mouseX - centerX) * 180/π
```

**Rotation Delta:**
```javascript
angleDelta = currentAngle - lastAngle
rotationOffset += angleDelta
```

## UI/UX Considerations

### Visual Feedback
- ✅ Cursor changes (grab/grabbing)
- ✅ Time offset display updates in real-time
- ✅ Date/time inputs update automatically
- ✅ Clear instructions in UI

### Mode Conflicts Prevention
- ✅ Rotation auto-pauses animation
- ✅ Manual time change resets rotation
- ✅ Step buttons reset rotation
- ✅ Reset button resets everything

### User Guidance
- Instructional text: "Drag on canvas to rotate, or use buttons"
- Button tooltips explain direction and effect
- Time offset clearly labeled with +/- sign

## Testing Checklist

- [ ] Mouse drag rotates smoothly
- [ ] Rotation buttons work (15° per click)
- [ ] Time updates correctly (forward/backward)
- [ ] Time offset display accurate
- [ ] Animation pauses when rotating
- [ ] Date changes when rotating > 24 hours
- [ ] Reset button clears rotation
- [ ] Manual time change resets rotation
- [ ] Cursor changes appropriately
- [ ] Cross-browser compatibility

## Known Behavior

1. **Rotation persists** until user manually changes time or resets
2. **Step buttons** (±1 hour) reset rotation - clean time stepping
3. **Play button** works independently - can animate from rotated position
4. **Rotation wraps** - can rotate multiple times (360°+)

## Future Enhancements (Optional)

- [ ] Touch support for mobile devices
- [ ] Rotation snap to hour marks (15° increments)
- [ ] Visual rotation indicator (arc or angle marker)
- [ ] "Match Current Sky" preset button
- [ ] Rotation history/undo
- [ ] Fine rotation control (1° buttons)

---

**Feature Version:** 1.1.0
**Implemented:** 2026-03-05
**Status:** Complete and Ready for Testing
