# Rubik's Cube Solver — Interactive Demo

A clean, responsive, and accessible web demo that visualizes a 3x3 Rubik's Cube, lets you scramble and solve it, and provides clear, interactive controls for manual exploration and algorithm playback.

## Quick Start

1. **Open the application:** open `index.html` in a modern web browser.
2. **Scramble:** click the "Scramble Cube" button to generate a randomized, solvable scramble (default: 25 moves).
3. **Solve:** click "Solve Cube" to animate the solver (default interval: 800ms between moves).
4. **Manual control:** use the face rotation buttons (for example `U`, `U'`, `D`, `D'`) to manipulate the cube yourself.

## Files

- `index.html` — Main HTML structure with controls and display areas
- `styles.css` — Styling with responsive layout and smooth animations
- `rubiksCube.js` — Object-oriented `RubiksCube` class, full cube state and rotation logic
- `solver.js` — Solver logic and step planning for any valid cube state
- `app.js` — Glue code: UI wiring, event handlers, scramble/solve orchestration

## Key UI / UX Improvements

- Clear, scan-friendly structure: short sections and descriptive headings to help users get started fast.
- Immediate visual feedback: the SVG cube re-renders after every move and provides status messages for major actions (Scrambling, Solving, Solved).
- Move history and counters: current move count and a move history log give users context during manual play and automated solve runs.
- Animated playback: solver steps are animated with a configurable delay to make the solving process easy to follow.
- Responsive presentation: the cube net and controls adapt to different viewport sizes so the demo works well on desktop and mobile.
- Accessible design considerations: high-contrast sticker colors, clear focusable controls, and concise status text for screen readers.
- Lightweight, focused UI: essential controls are prominent; advanced information (like the full solution list) is grouped and easy to scan.

## Controls (what each control does)

- Face buttons (e.g. `U`, `U'`, `D`, `D'`, `L`, `L'`, `R`, `R'`, `F`, `F'`, `B`, `B'`) — apply the corresponding face rotation immediately and update the move history.
- "Scramble Cube" — runs a randomized, solvable sequence of moves and animates the scramble so users can follow along.
- "Solve Cube" — runs the solver algorithm and animates each step until the cube is solved.
- "Next Step" — when a solution is loaded, advances one step so users can step through a solution manually.
- "Reset" — returns the cube to the solved state and clears move history.
- Status panel — shows the current app state (Idle / Scrambling / Solving / Solved), the move counter, and quick tips.

## How to Explore the UI

- **Manually experiment:** use the face buttons to feel how moves affect the cube; the move history and SVG update in real time.
- **Watch the solver:** trigger an automated solve to see the algorithm in action; the animated step playback makes it easy to learn common move sequences.
- **Step through solutions:** use "Next Step" to move slowly through the solver's plan for learning or debugging.

## Design & Interaction Notes

- Visual hierarchy: primary actions (Scramble / Solve / Reset) are grouped and styled for immediate recognition.
- Micro-interactions: button presses animate subtly to provide tactile feedback; the cube animation eases cognitive load when following move sequences.
- Performance: rendering uses SVG so the visualization remains crisp at different zoom levels and on high-DPI displays.

## Accessibility & Responsiveness

- Color choices follow classic Rubik's Cube conventions (white, yellow, orange, red, green, blue) with sufficient contrast for visibility.
- Controls are keyboard-accessible and focusable; status text updates are concise to aid screen-reader users.
- Layout adapts to smaller screens by stacking controls and scaling the cube to preserve usability.

## Tips & Best Practices

- If the solver seems slow, try increasing the animation interval between moves in `app.js` to better observe each step.
- Use the move history to copy/paste sequences for testing or to reproduce interesting patterns.
- For debugging, the console logs key events and the scramble/solution sequences.

## Developer Notes

- The `RubiksCube` class in `rubiksCube.js` encapsulates the cube state and all face rotations; unit tests can be built around that class for reliable behavior.
- The solver produces a step list that `app.js` consumes and animates; the solver and UI are intentionally decoupled to keep concerns separated.
- Contributions: feel free to open issues or submit PRs — focus areas that help UX include keyboard shortcuts, improved ARIA labels, or an interactive tutorial overlay.

