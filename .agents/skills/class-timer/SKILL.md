---
name: class-timer
description: Reusable 4-mode classroom countdown timer overlay (Class Start, Break, Research, Solve) for every teaching presentation in this project. Includes keyboard shortcut (T to toggle, Esc to hide), live TopNav status pill, SVG progress ring, target clock time, quick +2/3/4/5/10m & custom minute presets, optional research/solve prompt input, Web Audio chime, and Web Speech API voice announcements. Always include this in every new teaching deck.
---

# Classroom Timer Overlay (4 Modes)

Every teaching deck in this project should include the **4-mode `ClassTimerOverlay`** so the instructor can run live timers at any point in class without leaving the presentation:

| Mode | Label | Default Subtitle | Voice Announcement on Finish |
| --- | --- | --- | --- |
| `start` | Class Start | Grab a coffee, open your editor & get ready. | `"Let's start the class."` |
| `break` | Break | Stretch, grab water, and be back before the chime. | `"Break is over. Let's resume the class."` |
| `research` | Research | Look up the concept, test ideas, and prepare your answer. | `"Research time is up. Let's discuss what you found."` |
| `solve` | Solve | Write your solution and test it before the chime. | `"Time is up. Let's review the solution together."` |

## Required Capabilities

1. **Global Shortcut & TopNav Trigger:**
   - Pressing **`T`** (when not typing inside an `input`, `textarea`, or `contentEditable` / CodeMirror editor) toggles the full-screen timer overlay.
   - Pressing **`Esc`** hides the overlay without stopping a running countdown.
   - `TopNav` renders a compact timer button (`⏱ Timer (T)` when idle, or live `⏱ 04:12 · RESEARCH` pill when running/paused in the background).
2. **4-Mode Switcher:**
   - `Class Start`, `Break`, `Research`, and `Solve` tabs at the top of the overlay.
   - In `research` and `solve` modes, display an inline **Research / Task Prompt** input so the instructor can type or show the exact question students should research and answer while the timer runs.
3. **Flexible Time Controls:**
   - **Target clock time (`<input type="time">`)** — auto-calculates duration from the current time (ideal for "Class starts at 6:15 PM").
   - **Quick add presets:** `+2m`, `+3m`, `+4m`, `+5m`, `+10m`, plus a **Custom minutes** form.
   - **Pause / Resume** and **Reset** controls.
4. **Finished State with Audio + Voice:**
   - Plays a gentle 4-note Web Audio chime (`523.25`, `659.25`, `783.99`, `1046.5` Hz) and speaks the mode-specific announcement via `window.speechSynthesis`.
   - Shows a clean completion card with **Replay Voice** and **Continue →** buttons.
5. **Active-Page Gating:**
   - Always gate `useClassTimer(isActive)` and `ClassTimerOverlay` behind `useIsActivePage()` from `@open-slide/core` so thumbnails, overview grids, and PDF exports never mount duplicate intervals or keyboard listeners.
6. **Event Isolation:**
   - Call `e.stopPropagation()` on overlay clicks and key events inside inputs so interacting with the timer never advances slides.
