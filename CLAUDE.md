# CLAUDE.md — Parker Songbook Tool: Complete Development Log

## Project Overview

**Application:** Charlie Parker Songbook Trainer  
**Version:** 7.0 → 7.3 (UX Refactor Edition)  
**Tech Stack:** Vanilla JavaScript SPA, pure CSS, no build system  
**Entry Point:** `index.html` (single file, ~8,000 lines)  
**Active Branch:** `claude/ux-ui-audit-analysis-57f4db` (merged to `main` as PR #148)

---

## Codebase Architecture

- Single HTML file SPA with inline CSS, HTML, and JavaScript
- 9 external JavaScript modules in `/js/` (including `pitch-processor.js`)
- Resonance Engine in `/src/features/resonance-engine/`
- Pure CSS design system with CSS custom properties
- No framework (no React/Vue/Svelte), no build tool, no runtime dependencies
- `package.json` exists only for the dev `test` script (`npm test` → `node tests/run-all.js`); there are no installable deps
- CI: `.github/workflows/ci.yml` runs `npm test` on every push and PR to `main`
- CDN dependencies (all version-pinned with SRI `integrity` + `crossorigin="anonymous"`): AlphaTab `@coderline/alphatab@1.8.3`, SVGuitar 1.7.1, JSZip 3.10.1
- Web Audio API for synthesis + AudioWorklet for real-time pitch detection
- IndexedDB for practice session storage
- Service Worker for offline/PWA support
- **67 total songs** (22 core SONGS object + 45 OMNIBOOK_ADDITIONS)

---

## Song Library (66 Total)

### Core SONGS (22)
Anthropology, Au Privave, Barbados, Billie's Bounce, Bloomdido, Blues for Alice, Cheryl, Chi Chi, Confirmation, Dewey Square, Donna Lee, Ko-Ko, Moose the Mooche, Now's the Time, Ornithology, Relaxin' at Camarillo, Scrapple from the Apple, Yardbird Suite, Parker's Mood, Embraceable You, Oh, Lady Be Good, Crazeology

### Omnibook Additions (45)
An Oscar for Treadwell, Another Hairdo, Back Home Blues, Bird Gets the Worm, Blue Bird, Buzzy, Card Board, Celerity, Chasing the Bird, Cosmic Rays, Diverse, KC Blues, Kim, Laird Baird, Marmaduke, Mohawk, My Little Suede Shoes, Passport, Perhaps, Red Cross, Relaxing With Lee, Segment, Shawnuff, Si Si, Steeplechase, The Bird, Thriving From a Riff, Visa, Warming Up a Riff, Ah-Leu-Cha, Cool Blues, Constellation, Celebrity, Drifting on a Reed, Leap Frog, Little Willie Leaps, The Hymn, Stupendous, Bongo Bop, Lover Man, Quasimodo, Salt Peanuts, Tiny's Tempo, Meandering, Bebop

### Source / Deduplication
- 46 unique tunes sourced from `docs/omnibook_xml (1).zip` (AutoImprov MusicXML collection) — all are present  
- Duplicates consolidated: Au Private 1+2 → Au Privave; Kim 1+2 → Kim; Mohawk 1+2 → Mohawk; Now's The Time 1+2 → Now's the Time; Ko Ko → Ko-Ko  
- 15 additional Parker heads added manually (session 2026-05-19): Ah-Leu-Cha, Cool Blues, Constellation, Celebrity, Drifting on a Reed, Leap Frog, Little Willie Leaps, The Hymn, Stupendous, Bongo Bop, Lover Man, Quasimodo, Salt Peanuts, Tiny's Tempo, Meandering

---

## Bugs Found & Fixed

### 1. Missing CSS Variables (`--border`, `--card`)
**Location:** `index.html` (inline styles on `#sectionSelect` and `#sectionTabDisplay`)  
**Fix:** Added `--border: var(--barline)` and `--card: var(--panel)` as aliases in `:root`, plus new design tokens `--radius`, `--transition`, `--shadow-md`, `--focus-ring`.

### 2. JSZip CDN Failure — No Error Handling
**Fix:** Added `onerror` handler to JSZip `<script>` tag. `exportSectionZip` wrapped to show a toast instead of bare `alert()` when JSZip is unavailable.

### 3. Missing ARIA Live Regions
**Fix:** Added `aria-live="polite"` and `role="status"` to `#playStatus`, `#audioStatus`, `#resonanceStatus`, `#analysisChord`, `#statsBar`.

### 4. Misleading H2 Text
**Fix:** Updated from "18 Bebop Classics — PRO Edition" to "Complete Bebop Songbook".

### 5. Missing Semantic HTML Landmarks
**Fix:** Changed `<div class="card">` to `<main class="card" role="main">`. Added `<a class="skip-link" href="#sheet">`.

### 6. AlphaTab Transposition — `window.*` False Guards
**Location:** `alphaTabNotationModule` — `getSemitones()` and `getTuneOriginalKey()`  
**Issue:** Guards used `window.NOTE_IDX` and `window.SONGS` which are `const` top-level declarations and therefore NOT properties of `window`. Guards always evaluated false; transposition always returned 0; original key always returned null.  
**Fix:** Removed `window.*` guards; access `NOTE_IDX`/`SONGS` directly from enclosing scope.

### 7. GP Badge Not Appearing on Load
**Issue:** `updateGpBadge()` was never called at startup or on preference restore, so the AlphaTab notation badge only appeared after user interaction.  
**Fix:** Added `updateGpBadge()` call after `renderLeadSheet()` in both the startup sequence and `_loadAndApplyPrefs()`.

### 8. Guitar Pro Uploads Never Played the Melody
**Issue (3 compounding bugs):**
1. The `#importFileInput` `accept=".xml,.mxl,.mid,.midi,.gp,.gp3,.gp4,.gp5,.gp7,.gpx"` filter caused iOS Safari to grey out GP files (it doesn't recognise those extensions/MIME types), so only `.xml`/`.midi` could be selected — matching the report that "it only accepts XML and MIDI."
2. `handleImportFile` routed modern zip-based `.gp` (GP6/7/8 containers) into the **legacy binary** `parseGPHeader` path and only ever produced a junk placeholder progression (`CΔ7 Am7 Dm7 G7`) — the melody was never loaded.
3. The `attachImportHook` that was meant to load GP into the alphaTab Heads player was effectively dead: the importer's own `change` listener calls `fileInput.value = ''` first, clearing the `FileList` before the hook reads it.

**Fix:**
- Removed the `accept` attribute (extension is still validated in `handleImportFile`).
- Rewrote the GP branch in `handleImportFile` to cover `gp/gp3/gp4/gp5/gp6/gp7/gpx`, detect the container type via the `PK` (zip) magic bytes, extract a title (gpif `<Title>` for zip, `parseGPHeader` for binary), and load the **actual transcription** into the player via the new `window.hdLoadArrayBuffer(buf, name)` — so the melody plays accurately. No more junk placeholder progression.
- Added `window.hdLoadArrayBuffer` to `alphaTabHeadsModule` (refactored out of `attachImportHook`); `api.load()` auto-detects the format. Works for drag-drop **and** click-to-browse.
- Scoped `attachImportHook` to `xml`/`mxl` only so GP can't be double-loaded.

### 9. Confirmation Head Crashed alphaTab (`t.staves`)
**Issue:** The bundled `docs/Charlie Parker - Confirmation.gp` was a 2-track GP7 file that threw `undefined is not an object (evaluating 't.staves')` in the alphaTab renderer — the head showed chords but never the melody.  
**Fix:** Replaced it with the user-supplied single-track, alphaTab-authored GP8 transcription of the Confirmation head (clean melody track that loads and plays reliably). `OMNIBOOK_TUNES`'s `Confirmation` entry already points at this filename.

### 11. Parker Heads Library — Blank Manuscript for 4 Tunes + "Bebop" Missing Entirely
**Reported (2026-09-04):** A handful of Parker Heads library entries opened with an empty staff — time signature but zero notes — and the Dizzy Gillespie / Charlie Parker head "Bebop" was not in the library at all.

**Root cause:**
- `An Oscar for Treadwell` and `Passport` were mapped to `omnibook_xml/*.xml` chord-chart stubs (rhythm-slash notation, no melody data), and `Cool Blues` and `Tiny's Tempo` were mapped to `alphatex/*.alphatex` chord charts. In every case the underlying source file contains chords only — hence the blank staff.
- `Bebop` had no entry anywhere: not in `OMNIBOOK_ADDITIONS`, not in either `OMNIBOOK_TUNES` array.

**Fix:**
- Added 5 user-supplied Guitar Pro transcriptions (full melody tracks) under `docs/`:
  `Charlie Parker - An Oscar For Treadwell.gp`, `Charlie Parker - Cool Blues.gp`, `Charlie Parker - Passport.gp`, `Charlie Parker - Tinys Tempo.gp`, `Charlie Parker - Bebop.gp5`.
- Repointed the four existing `OMNIBOOK_TUNES` entries (in BOTH the Heads Library array at `index.html:6443` AND the Notation Viewer array at `index.html:7302`) from the empty XML/alphatex stubs to the new `.gp/.gp5` files. AlphaTab auto-detects format from headers, so no format-specific loader code is needed.
- Added a new `Bebop` entry to `OMNIBOOK_ADDITIONS` (F major, 32-bar AABA, Advanced) so the tune appears in the songbook dropdown, plus a matching `Bebop` entry in both `OMNIBOOK_TUNES` arrays so its melody loads in the Heads Library and Notation Viewer.

Songbook total went from 66 → 67.

### 10. Duplicate `id="practicePanel"` — Invalid HTML, Silently Broken Dashboard Refresh
**Location:** `index.html` lines ~1062 and ~1360 (v7.2)  
**Issue:** Two different `<details>` elements shared the identifier `practicePanel` — the simplified session tracker at the top of the card and the drills/suggestions dashboard near the bottom. Because `getElementById` returns only the first match, the `toggle` listener that lazily rendered the dashboard was silently wired to the wrong panel, and the "refresh on session save" gate in `stopSession()` checked `.open` on the wrong element.  
**Fix (PR #148):** Renamed the second element to `id="practiceDrillsPanel"`. Updated both querySelector references (`index.html:5722` in `stopSession`, `index.html:5898` in the toggle listener) to point at the renamed element. HTML is now valid; the drills dashboard refresh gate now checks the correct panel.

---

## Features Added

### 1. AlphaTab Notation Integration
- AlphaTab CDN library `@coderline/alphatab@1.8.3` (pinned, SRI-protected) loaded with AudioWorklet SoundFont
- GP file loading from `/docs/` directory (13 GP/GPX files bundled)
- Notation tab inside the lead sheet panel; renders standard notation + tablature
- Transposition via `getSemitones()` + AlphaTab `settings.display.transpositionPitches`
- GP badge indicator on song name when a GP file is available
- AlphaTex export from Section Lick Generator

### 2. Progressive Web App (PWA)
- `service-worker.js`: cache-first strategy for all app shell assets and CDN resources
- `manifest.json`: standalone display, theme color, maskable SVG icon
- `icons/icon.svg`: treble clef on dark purple background
- Offline banner (`#offlineBanner`) shown when `navigator.onLine` is false
- Cache version: `cp-songbook-v3`; bump on any shell change
- CDN caching locked to an explicit pinned-URL allowlist (`CDN_ASSETS`), not a host wildcard

### 3. Practice Session Tracker
- IndexedDB database `cp_practice_db` v1, store `sessions` with `by_tune` + `by_date` indexes
- Auto-start session when tune is selected/changed; auto-stop on app close
- `#practicePanel` (`<details>`) collapsible panel: active session timer, stats (total sessions, total time, streak), last-10 sessions table
- CSV export via `pjExportBtn`
- Weighted random tune selection: capture-phase listener on `#randomTune` button uses `stopImmediatePropagation()` to intercept before original handler; skews toward under-practiced tunes
- `MutationObserver` on `#tuneSel` re-annotates dropdown options after every `populateTuneDropdown()` rebuild

### 4. Real-Time Pitch Detection
- `js/pitch-processor.js`: `AudioWorkletProcessor` implementing YIN pitch detection algorithm  
  - 2048-sample window, 512-sample hop size, 0.10 CMNDF threshold  
  - RMS silence gate (threshold 0.008)  
  - Parabolic interpolation for sub-sample accuracy  
- `pitchModule` IIFE in `index.html`: `getUserMedia` → `AudioContext` → `AudioWorkletNode`  
  - Audio processed entirely locally (worklet not connected to destination)  
  - Note name display with cents deviation  
  - In-scale scoring: compares detected note PC against current bar's chord scale PCs  
  - Fretboard highlight: adds `.pitch-live` class to matching fret cell(s)  
- `#togglePitch` button: toggles mic on/off; `#pitchDisplay` panel shows live data
- Privacy notice rendered in UI: "🔒 Audio processed locally — never leaves your device"

### 5. SVG Fretboard Redesign
- Replaced `<div class="string">` / `<div class="fret">` layout with a single SVG element
- Dark wood-grain linear gradient background (`fbWood` gradient: `#6b4423` → `#4a2e14`)
- Ivory nut rect, metal fret line rects, string lines with stroke-width increasing by gauge
- Position dot markers: single dot at frets 3/5/7/9, double dot at 12; fret numbers below
- String name labels (E B G D A E) at left edge
- `<g class="fret">` cells: each contains `<circle>` + `<text>` children
  - `g._circle` and `g._label` shortcuts for fast attribute access
  - `Object.defineProperty(g, 'textContent', ...)` routes through SVG `<text>` for compatibility with existing code (shows interval label — second line of two-line strings)
  - All cells registered in `_fretGrid = new Map()` keyed `"engineString_fretNum"` for O(1) lookup
- `findFretEl()` uses `_fretGrid.get()` instead of DOM traversal
- `clearFretboard()` resets SVG `fill`/`stroke` via `setAttribute`
- `showFretboard()` and `showLibraryScale()` use `fr._circle.setAttribute('fill', ...)` / `fr._label.setAttribute('fill', ...)`
- `buildFretMarkers()` is a no-op (markers drawn inline during `buildFretboard()`)
- SVG is responsive: `width="100%"`, `height="auto"`

### 6. Accessibility & UX (v7.1)
- Skip navigation link (`.skip-link`)
- Quick tune search: always-visible text input, live "N / 66" count
- `localStorage` preference persistence (`cp_songbook_v7_prefs`)
- Keyboard shortcuts: `Space` = play/stop, `Esc` = stop all, `R` = random, `G` = generate
- Toast notification system: non-blocking, auto-dismiss, 5-stack, slide-in animation
- Dark-theme scrollbar, smooth `.bar.playing` transition, `audioReadyPop` animation
- `@media (max-width: 480px)` breakpoint for very small screens

### 7. UX v7.3 Refactor — Workflow Modes, Global Transport, Standardized Toggles (PR #148)

Resolves the four highest-priority UX gaps identified in the ISO 9241-11 / ISO 25010 audit of v7.2 without touching audio pipelines or existing feature JS. Single commit, `+841 / −65` in `index.html`; all 5 test suites pass.

#### 7a. Workflow-Based Progressive Disclosure
- New `.mode-nav` tablist above the fold with four workflow modes:
  - **📖 Learn** — Chord grid, chord-scale analysis, fretboard, voice leading
  - **🎯 Practice** — AlphaTab Notation / Tab, Parker Heads player, fretboard
  - **🎸 Improvise** — Resonance Engine, Section Lick Generator, Scale Library, fretboard
  - **📊 Journal** — Practice session tracker, drills / suggestions, Practice Tips card
- Panels tagged with `data-modes="learn practice …"`; `body[data-active-mode="…"]` CSS uses `display: revert` so legacy inline `style.display` (used by tab-view switches) still overrides for in-mode transitions.
- Auto-stops any active transport on mode switch to prevent audible collisions.
- Last-active mode persisted to `localStorage` key `cp_active_mode_v73`.
- Practice Tips converted from a single run-on paragraph into a `.tips-card` with tagged rows (Theory / Focus / Tempo / Fretboard / Audio / Explore), a keyboard-shortcut row, and a difficulty-legend row.

#### 7b. Unified Sticky Global Transport (`.global-transport`)
- Single Play / Stop / Loop plus BPM and Speed at the bottom of the main card (sticky).
- `routePlay()` dispatches to the correct legacy button by active mode:
  - **Learn** → `#playBtn` (chord grid playback)
  - **Practice** → `#atMainPlayBtn` when Notation / Tab view is active, else `#headPlayBtn`
  - **Improvise** → `#resonancePlayBtn`
  - **Journal** → transport disabled (no playback target)
- `routeStop()` broadcasts to every legacy stop button so nothing lingers across modes.
- BPM ↔ Speed sync bidirectionally with legacy `#bpmInput`, `#hdSpeedSlider`, and `#atMainSpeedSlider` via `dispatchEvent(new Event('input'|'change'))` — legacy handlers stay untouched.
- Blocking `.audio-consent-overlay` gates transport until the user acknowledges audio; dismisses on first user gesture and the existing document-level `unlockAudio` handler still fires on the same event, so the `AudioContext.resume()` gesture is preserved.
- Space / Escape captured with `stopImmediatePropagation()` so the legacy Learn-only `kbShortcuts` handler at `index.html:5132` never double-fires in Practice / Improvise modes.

#### 7c. Standardized Toggle Pill Pattern (`aria-pressed`)
- New `.toggle-pill` CSS pattern with an immutable text label and a sliding switch driven entirely by `aria-pressed`.
- Applied to: `metroBtn`, `tempoTrainerBtn`, `toggleResonance`, `togglePitch`, `resonanceArrowsBtn`, `resonanceAutoPlayBtn`, and the new `gtLoopBtn`.
- A per-button `MutationObserver` reads the legacy `e.target.textContent` mutation and translates it into `aria-pressed="true|false"`, then restores the static label from `data-toggle-label` — legacy click handlers keep working unchanged.
- Explicit three-tier heading utility classes (`.h-mode` / `.h-panel` / `.h-sub`) applied to the mode heading and panel `<h3>`s so parent panels no longer render as visual siblings of their child components.
- Removed text-swap state encoding (`"Loop: OFF"` → `"Loop: ON"`); the visible label is always `"Loop"`, and state lives in colour + switch position.

#### 7d. Prerequisite Hints + ARIA Live Tiering
- Section Lick post-actions (`Save TAB` / `ZIP` / `Preview`) changed from `display: none` to `disabled` + `aria-disabled="true"` with a visible `.prerequisite-hint` reading "Generate a section first"; hint clears and buttons enable after Generate produces output.
- Resonance Engine panel gets a "Select a bar in Learn mode to unlock lick generation" hint that toggles from the shared `lastBarData` state on every bar click.
- Toast container downgraded from `role="alert"` / `aria-live="assertive"` → `role="status"` / `aria-live="polite"`; a wrapper around `showToast()` re-elevates the container to `assertive` only for `type === 'error'`.

### 8. Real-Time Practice Enhancements v7.4

Seven real-time practice features plus pitch scoring, implemented as four pure JS modules (`js/pitchScoring.js`, `js/tempoRamp.js`, `js/silentBars.js`, `js/callResponse.js`) with UI integration in the `practiceEnhancements()` IIFE in `index.html`.

#### 8a. Tempo Ramp in Loop
- `TempoRamp.createRamp({ start, target, step, passesPerStep })` tracks clean loop passes
- On each loop boundary `_ramp.pass(clean)` returns `{ bpm, event, passes }`: `hold` (counting), `advance` (+step BPM), `backoff` (−step on fail), `target` (reached goal)
- UI: `#tempoRampBtn` toggle pill + `#rampControls` div (start/target/step/passes inputs)
- Ramp only activates when looping is enabled; toasts report advances/backoffs/target reached
- `_lastPassClean` flag set `false` by any outside-note detection in `onFrequency()`

#### 8b. Silent Bars (Ear Training)
- `SilentBars.buildMask(barCount, mode, density, pass)` returns `boolean[]` (true = audible)
- 5 modes: `off`, `alternate` (pairs), `lastHalf`, `random` (density param), `progressive` (ramps with loop pass)
- UI: `#silentBarMode` select in playback options row
- `tick()` checks `_barMask[playIdx]`; muted bars get `.bar-muted` CSS class (striped gradient)
- Metronome always fires regardless of `audible` flag — the core ear-training mechanic

#### 8c. Look-Ahead Guide Tones
- `tick()` computes `nextBarData` from `bars[playIdx+1]` on every bar advance
- `showFretboard()` overlays next bar's guide tones with `.gt-next` class (dashed cyan stroke, `→` glyph)
- `#gtTarget` banner shows "Cm7 → F7" voice-leading direction
- UI: `#lookAheadBtn` toggle pill; `showLookAhead` state variable

#### 8d. Beat Pulse on Bar
- Active bar receives `.bar-beat` class with `@keyframes barPulse` (scale 1→1.04→1, box-shadow glow)
- Animation duration set to bar duration (`(60/bpm)*4` seconds) for tempo-synced pulse
- Class cleared on `stopPlayback()` along with `.bar-muted`

#### 8e. Call & Response
- `CallResponse.createMatcher(targetPcs, { skipTolerance })` — streaming pitch matcher
- `feed(pc)` returns `'progress'|'ignore'|'complete'`; skip tolerance allows one missed note
- `crCycle()` async state machine: `CALLING` (app plays lick via resonance) → `LISTENING` (mic captures player response) → `JUDGING` (compare via matcher accuracy) with timeout fallback
- UI: `#gtCallResponseBtn` button + `#crStatus` display in global transport
- Integrates with existing pitch detection: `onFrequency()` feeds detected PCs to `_crMatcher`

#### 8f. Stand Mode
- `body.stand-mode` CSS: hides most detail panels but keeps the Scale Library available in Improvise; enlarges chord cells to 1.45×, 120px min bar height
- `navigator.wakeLock.request('screen')` prevents display sleep; re-acquires on `visibilitychange`
- UI: `#gtStandModeBtn` toggle in global transport
- `enterStandMode()` / `exitStandMode()` functions with graceful fallback when Wake Lock API unavailable

#### 8g. Per-Chorus Modulation
- `MOD_CYCLES` map: `fourths` (+5), `minor3rd` (+3), `halfStep` (+1), `random`
- `_keyStep` accumulates semitones at each loop boundary when `modulateEnabled`
- Calls `renderLeadSheet()` with transposed root, then re-acquires `bars` (hence `let bars` in `startPlayback`)
- UI: `#modulateBtn` toggle pill + `#modulateCycle` select (4 cycle options)

#### 8h. Pitch Scoring Integration
- `PitchScoring.gradeNote(pc, cents, chordPcs, scalePcs, guidePcs)` classifies each pitch
- Categories: `guideTone` (1.25×), `chordTone` (1.0×), `scaleTone` (0.6×), `outside` (0×)
- Intonation: linear 1→0 falloff from ±10¢ to ±50¢
- `scoreBar(grades)` returns weighted 0–100 score or null for empty bars
- `_barGrades[]` collects grades per bar; outside notes flag `_lastPassClean = false` for tempo ramp

### 9. Deep-Link Routing v7.5 (R1 — UX audit follow-up)

Serializes the four navigation axes — `{mode, tune, key, view}` — into `location.hash`, so any app
state is bookmarkable, refresh-durable, and shareable (the enabling feature for the README's
"For Educators" link-sharing story). Single additive commit, `+128 / −0` in `index.html`; no audio
or render logic touched.

- **Hash format:** query-style `#mode=learn&tune=Now%27s+the+Time&key=Bb&view=grid`. Order-independent
  and encoding-safe — `URLSearchParams` on both ends round-trips apostrophes/commas/spaces symmetrically
  (verified against `Now's the Time`, `Oh, Lady Be Good`, `Relaxin' at Camarillo`), so no slug↔title map.
- **Router-not-replacer:** inbound state drives the *existing* pipelines — set `tuneSel.value` + dispatch
  `change`, set `keySel.value` + dispatch `change`, call `window.__cpApplyMode` / `window.__cpApplyView`.
  No render/audio reimplementation, consistent with the v7.3 global-transport pattern.
- **Two new window hooks** (same idiom as `hdLoadArrayBuffer` / `reportTransportState`): `__cpApplyMode`
  (= `setActiveMode`, exposed from the v7.3 IIFE) and `__cpApplyView` / `__cpGetView` (= `switchView` /
  `currentView`, exposed from the AlphaTab IIFE). The router IIFE lives at the end of the main script and
  reaches these axes only through the hooks — no scope surgery.
- **Precedence:** hash **wins** over `cp_songbook_v7_prefs` on load (a shared link overrides the
  recipient's last session). No hash → existing prefs restore is untouched, then the URL is seeded from
  restored state so it is always shareable.
- **Outbound** writes use `history.replaceState` (no history spam, does not fire `hashchange`) via a
  next-tick debounce, on additive `change`/`click` listeners and `cp:navigation` events from the mode/view setters. The router ignores events until `load` so preference restoration cannot replace an incoming shared hash. **Inbound** `applyHash` runs on `hashchange`
  (manual edits / bookmarks) and once on `window.load` (after mode init, `_loadAndApplyPrefs`, and all
  DOMContentLoaded wiring have settled).
- **Edge cases:** invalid tune (not in `SONGS` after `canonicalTuneTitle`) → ignored; invalid key (no
  matching `<option>`) → ignored; invalid mode → `setActiveMode` defaults to `learn`; invalid view →
  guarded to `grid|notation|tab`; apply→change→write→apply re-entrancy → `_applyingHash` flag; all apply
  work wrapped in `try/catch`. Back/forward is a deliberate non-goal (avoids a back-stack entry per
  key-cycle).

### 10. Two-Tier Navigation Disambiguation v7.6 (R2 — UX audit follow-up)

Resolves the "is this a fifth mode?" ambiguity between the workflow `mode-nav`
(Learn / Practice / Improvise / Journal) and the lead-sheet view tabs
(Chord Grid / Notation / Tab), which previously rendered as visual peers — both
`role="tablist"`, both rounded-pill rows at similar altitude. CSS + markup only,
no JS logic touched.

- **Segmented control, not a peer tablist:** the view tabs are wrapped in a new
  `.sheet-view-header` bar carrying a `"Lead sheet view"` label + a compact
  connected `.seg-control` (single bordered track, dividers between buttons,
  squared bottom to fuse into the panel below). Deliberately quieter and smaller
  than the large uppercase gradient mode pills, so it reads as a subordinate of
  the active mode.
- **Cascade correctness:** `data-modes="learn practice"` moved from the inner
  `#atViewTabs` to the `.sheet-view-header` wrapper, freeing the inner control
  from the progressive-disclosure cascade (its `display:inline-flex` now applies
  unconditionally). The header's in-mode `display:flex` is set via
  separate `body[data-active-mode="learn"]` and `body[data-active-mode="practice"]` rules to outrank the
  `[data-modes]` reveal's `display:revert` (~0,2,1) — the same specificity trick
  documented for `nav.mode-nav` and the `.playback-bar[data-modes]` stub.
- **ARIA:** `#sheet` is now a proper `role="tabpanel"` (`aria-labelledby="atTabGrid"`)
  — both view-tab targets are tabpanels (`#alphatab-container` already was); the
  view `role="tablist"` is labelled by the visible `#sheetViewLabel`. The
  `mode-nav` remains a landmark-scoped tablist over `#main-content` (progressive
  disclosure across one shared region, not classic swappable panels), left as-is.
- **Compatibility:** all button ids / `data-view` / `.at-view-tab` classes are
  unchanged, so `switchView`, `atNotInit`, and the R1 deep-link router
  (`__cpGetView` / `__cpApplyView` + `.at-view-tab` click listeners) keep working
  untouched. Verified by headless Chromium screenshot.

### 11. First-Run Guided Tour v7.7 (R3 — UX audit follow-up)

A dismissible, six-step walkthrough that orients new users to the four workflow
modes, tune search, the lead-sheet view switcher, and the global transport.
Additive overlay only (CSS + one markup button + one JS IIFE); no pipeline JS
touched.

- Auto-starts once — gated on `localStorage` key `cp_tour_seen_v76` — and only
  after the audio-consent gate clears (a `MutationObserver` on `body.audio-ready`)
  so the two overlays never stack. Reopenable anytime via the `#tourBtn` (❓ Tour,
  anchored top-right of the now-`position:relative` `.card`).
- Built in JS at runtime: a `.tour-backdrop` dims the page, the referenced control
  is "lifted" with a ring (`.tour-lift`, save/restore of inline `position`+`zIndex`
  so sticky elements like `.mode-nav` / `.global-transport` are not disturbed),
  and a `.tour-card` shows step title/body + progress dots + Back/Next/Skip.
- Accessibility: `role="dialog"` + `aria-modal`, `Esc` closes, `←/→` navigate,
  focus moves to the primary button and is restored on close. A one-line guard in
  the v7.3 Space/Escape transport handler yields those keys while the tour is open.
- All copy is static (no dynamic `innerHTML`). Step 4 references `.sheet-view-header`
  and switches to Learn mode first (`window.__cpApplyMode`).

### 12. Practice-Journal Store Reconciliation v7.7 (R4 — UX audit follow-up)

Resolves the long-standing two-database divergence (`cp_practice_v1` drills vs
`cp_practice_db` journal) that made the two dashboards disagree, and adds a
cross-device continuity seam.

- **Pure, headless-tested core** `js/practiceStore.js`: `normalizeSession()`
  coerces both record shapes into one superset (keeps drills' `startTime` AND
  journal's `ts`/`date`), and `mergeStores()`/`dedupe()` collapse a session logged
  in both stores into one via **interval-overlap** matching (same tune +
  overlapping `[startTime, ts]`), keeping the longer-duration record. "Migrate,
  don't drop": a session in only one store survives; idempotent. Covered by
  `tests/practiceStore.test.js`.
- **Unified read model** `window.cpGetAllSessions()` merges both stores through
  the tested merger; both `refreshDashboard` (drills) and `refreshJournal`
  (journal) — and CSV export — now read it, so every view shows one reconciled
  timeline. Live write paths are deliberately left untouched (lower risk than a
  physical migration); the normalized superset keeps every existing field read
  working, and both stores expose their reader (`__cpStoreA_getAll` /
  `__cpStoreB_getAll` + `__cpStoreB_add`) on `window`.
- **JSON Backup / Restore** (`#pjExportJsonBtn` / `#pjImportJsonBtn`): backup dumps
  the reconciled timeline; restore merges a backup into the canonical journal
  store, adding only sessions not already present (idempotent). Download reuses the
  existing proven `Blob` + `a.download` path — **no CSP change**.

### 13. Per-Tune Reference Recordings v7.7 (R5 — UX audit follow-up)

A "🔊 Hear the head" affordance under the lead sheet (Learn / Practice) with
YouTube and Spotify search link-outs for the current tune.

- **CSP-safe by design**: external `<a target="_blank" rel="noopener noreferrer">`
  navigations, not embeds. The app's locked-down CSP (`default-src 'self'`, no
  `frame-src`) and "audio stays local" posture are untouched — nothing is fetched
  into the page and no CSP directive is loosened. (An embedded player would require
  both CSP loosening and curated per-tune IDs; deliberately not done — noted as a
  future option.)
- Needs no curated data: `referenceLinks()` rebuilds each `href` from
  `canonicalTuneTitle(tuneSel.value)` on load and on every tune change
  (`…/results?search_query=` and `open.spotify.com/search/` with an
  `encodeURIComponent`d query), so it works for all 67 tunes.
- `.ref-row` uses the same `body[data-active-mode] .ref-row[data-modes]{display:flex}`
  specificity trick as R2's header to survive the progressive-disclosure cascade.

### 14. Uploaded Reference Audio v7.8 (R5.1 — user request)

Extends R5 so a user can attach **their own MP3** as a tune's reference recording
and play it inline — not just search external services.

- **Per-tune, persistent, device-local:** an "⬆ Upload MP3" control stores the
  picked file (as a Blob) in a dedicated IndexedDB database `cp_reference_audio`
  (store `clips`, keyed by canonical tune name — one clip per tune, replace on
  re-upload). On tune change (including R1 deep-link / prefs restore, which
  dispatch `change`) the clip for that tune is loaded and shown in a native
  `<audio controls>`; a ✕ Remove button deletes it. Nothing is uploaded anywhere.
- **CSP-safe:** playback uses a `blob:` object URL, already permitted by the
  page CSP's `media-src 'self' blob:` — **no CSP change**. `data:` URLs are
  deliberately avoided (not in `media-src`). Object URLs are revoked on every
  swap/clear to avoid leaks; a stale async read is ignored via a `_loadedTune`
  guard.
- **Graceful degradation:** if IndexedDB is unavailable (e.g. private mode) the
  clip still plays for the session, with a toast that it could not be saved.
- **Pure, tested validation:** `js/referenceAudio.js` `isAcceptableAudio()` gates
  by MIME type *or* extension (empty-type `.mp3` accepted), rejects non-audio,
  empty, and oversized (>30 MB) files. `tests/referenceAudio.test.js` covers all
  branches. DOM + IndexedDB wiring stays inline (matching the practiceStore
  pure-core / inline-IDB split).
- `.ref-player-row` is revealed only in-mode AND when a clip exists via
  `body[data-active-mode] .ref-player-row[data-modes]:not(.ra-empty){display:flex}`,
  so an empty player never occupies space.

### 15. Bebop Swing Groove Engine v7.9 (user request — "make it swing")

Replaces the naïve `audioMode === 'bebop'` backing track with a data-driven,
headless rhythm-section engine so the generated chord grid / MIDI chord player
actually swings. **werckmeister / Scaler / ChordPrism cannot be embedded** (C++
standalone / commercial VST — neither loads in a zero-build vanilla-JS SPA under
`default-src 'self'`); what's portable is the *concept* — a "feel" (style) table
that maps a chord → rhythmically-placed events — reimplemented natively. No CDN,
no binary, no CSP change, no build step.

- **Pure, tested core** `js/bebopGroove.js`: `buildBarPlan({root, chord, nextRoot,
  bpm, barIndex, feel, prevBassMidi, prevCompTop, seed})` returns a typed event
  plan `{swing, events[]}` where each event is
  `{voice, beat, eighth, midi, dur, vel, micro}` (positions in beats; renderer
  converts to seconds). Zero audio code → 100% headless-testable
  (`tests/bebopGroove.test.js`).
- **Three authenticity wins over the old fixed engine:**
  1. **Walking bass that leads.** Beats 1–3 are root/fifth/bridging chord tone;
     **beat 4 is a chromatic half-step approach into the *next* bar's root** — the
     defining move of a walking line, structurally impossible before because the
     old engine had no look-ahead. Octaves are placed nearest the previous note
     for a tight contour (`_bbPrevBassMidi` carried bar-to-bar).
  2. **Tempo-adaptive swing.** `swingRatio(bpm, feel)` interpolates a triplet-ish
     ~0.66 at slow tempos toward ~0.54 as tempo climbs (bebop straightens when
     fast) — replaces the fixed `sw = 0.64`.
  3. **Varied, humanized comping.** Guide-tone (3rd/7th/9th) rootless voicings,
     voice-led near the previous top note; a weighted pick among comp rhythm
     patterns (sparse / and-2-and-4 / Charleston / push / anticipate); per-hit
     velocity + behind-the-beat micro-timing from a **seeded PRNG** (mulberry32)
     so output is reproducible → testable.
- **Feel selector (the werckmeister "style" analogue):** `#bebopFeel` (Medium
  Swing / Up-tempo / Ballad) in the playback-options row drives swing curve, ride
  pattern (spang-a-lang vs sparse), comp density and kick feel. Persisted
  device-local to `localStorage` key `cp_bebop_feel_v79`.
- **Router-not-replacer integration:** `playBebopBackingBar()` is now a dumb
  renderer that dispatches plan events to the existing `_bbRide/_bbHihat/_bbKick/
  _bbBassNote` synths + a new per-voice `_bbCompNote`; the `tick()` loop feeds
  `bars[playIdx+1]` as `nextRoot/nextChord` (loop-aware) plus a bar counter. State
  (`_bbPrevBassMidi`, `_bbPrevCompTop`, `_bbBarCounter`, `_bbSeed`) resets in
  `startPlayback`/`stopPlayback`. Events scheduled in the past are dropped.
- Verified headlessly (Chromium): page loads with zero console errors, swing
  0.646@120 → 0.58@280 BPM, and beat-4 bass resolves a half-step into the next
  root. Service-worker shell updated (`bebopGroove.js` added; cache `v7`→`v8`).

### 16. "After Hours" Photo Backdrop v7.10 (user request — app background image)

Adds a Charlie Parker performance photo as the app's ambient background, folded
into the *existing* fixed backdrop layer rather than bolted on as a new one.
CSS + one asset + SW shell only; no pipeline JS touched.

- **Asset discipline:** the source upload was an 8.1 MB / 2160×3840 PNG — a
  non-starter as a web background. Downscaled to 1080×1920 and re-encoded as a
  progressive JPEG (`images/bg-parker.jpg`, **224 KB**, ~36× smaller; no alpha
  channel needed). One asset, `cover`-scaled, serves every viewport.
- **Router-not-replacer for the backdrop:** the photo is added as a layer inside
  the pre-existing `body::before` fixed, GPU-composited backdrop (the one that
  deliberately avoids `background-attachment:fixed` to dodge iOS scroll jank), not
  a new stacking layer. Layer order (topmost first): the signature brass/orchid/
  teal radial glows → a dark tint gradient `rgba(16,13,20,.52)→(11,9,14,.82)` for
  text readability → `url('images/bg-parker.jpg') center top / cover` → **the
  original opaque gradient, retained as the bottom layer** so the backdrop renders
  byte-identically to v7.9 if the photo ever fails to load (offline first-visit,
  404, CSP) — zero-regression graceful degradation.
- **Readability by construction:** `.card` panels are ~96% opaque and
  `.global-transport` carries its own opaque gradient, so the only text sitting
  directly on the backdrop is the hero (large shadowed title, pilled kicker,
  light-on-dark tagline). The tint is tuned so the sax player reads clearly in the
  hero and gutters while all hero text stays legible.
- **CSP-safe:** same-origin CSS `url()` is already covered by the page CSP's
  `img-src 'self'` — **no CSP change**. Added to the SW `SHELL` and bumped cache
  `v8`→`v9` so the backdrop is offline-durable.
- Verified headlessly (Chromium, desktop 1280×900 + mobile 390×844): image serves
  200, zero console errors, no failed requests; the figure is visible behind the
  hero/gutters with hero copy still readable.

### 17. Chord Voicings & Substitutions Overhaul v7.11 (user request — "of very little use")

Replaces the anemic chord-voicings pop-up (one transposed shell per chord, some
grids blank, boxes cut off) with a real voicing browser + a theory-driven
reharmonization engine. Business logic is fully isolated into pure, headless,
unit-tested modules; the DOM/renderer only consumes their canonical output.

**Root causes fixed (all three real bugs):**
1. **The 13-entry `jazzChordDatabase.js` shadowed the rich data.** `getChordVoicings`
   only fell back to `data/chords.json` (the vendored tombatossals DB — 4–5 real
   voicings per chord, each with a `midi` array) when the jazz DB had *nothing*;
   transposition almost always produced *something*, so the good data was never
   reached → the "1 voicings" truncation.
2. **`chords.json` voicings rendered blank.** `renderJazzVoicing` never converted
   the DB's flat `frets:[loE..hiE]` array into `[string,fret]` tuples, so those
   positions drew an empty grid (the blank `Bbm7/Eb7` box).
3. **ii–V pairs silently dropped half the chord.** `"Bbm7/Eb7"` was `split('/')`-ed
   and only `Bbm7` was ever looked up.

**New pure modules (Phase-2, headless-tested):**
- `js/voicingLibrary.js` — converts each `chords.json` position into a canonical,
  interval-labeled voicing (`R/3/5/b7` gold dots derived from open-string MIDI +
  fret geometry — works for all 12 keys × all suffixes, no reliance on the DB's own
  `midi`), merges the curated jazz shells first, dedupes by fret signature, sorts by
  neck position, caps the count. **Validates every voicing against the chord's real
  pitch-class set** (`ALLOWED_INTERVALS`) and drops junk — the shipped DB has a few
  mis-filed grips (e.g. an `Am7` shape under `Bbm7 pos0`). Tests reconstruct the DB's
  own `midi` from our geometry to prove the conversion, and assert the corrupt grip
  is rejected.
- `js/chordSubstitutions.js` — `getSubstitutions(root, quality)` → ranked, reasoned
  reharm options. Dominants → **tritone sub (bII7)**, **°7 on the 3rd (rootless b9)**,
  **m7b5 on the 3rd (rootless 9)**, related ii; **m11 ⇄ 7sus4** (a P4 apart, +5/+7);
  relative maj/min (Cmaj7⇄Am7, m7⇄maj6); minor ii–V (m7b5→V7b9). `classifyQuality`
  maps any suffix to a family. All the substitutions the request named are covered.

**Wiring / UI (Phase-3, router-not-replacer):**
- `ChordDataService.getRichVoicings(key, suffix)` = jazz shells + `VoicingLibrary`
  over `chords.json`; legacy `getChordVoicings` kept as a fallback. The tests that
  pin `getJazzVoicingsForChord` / `filterJazzVoicings` / `normalizeJazzSuffix` are
  untouched.
- `chordDiagram.js` hardened: renders canonical tuple voicings **and** legacy flat
  `frets` positions (bug 2 fix) — never an empty grid for a valid voicing.
- `chordVoicingsInit.js` `splitCompoundSymbol()` distinguishes a **ii–V/reharm pair**
  (`Bbm7/Eb7`, `Gm7/C7` — every part after `/` carries its own quality → voice BOTH)
  from a **slash/inversion bass** (`C/G`, `Cmaj7/E` — bare note after `/` → voice the
  left chord). Each chord gets its own block: voicings grid + clickable substitution
  chips that drill into the sub's own voicings.
- `chordVoicingsModal.js` rebuilt as a renderer of a structured `{title, chords[]}`
  payload; XSS-safe (`escapeHtml`), delegated sub-chip clicks, ARIA dialog + focus
  trap retained.
- **Cut-off fixed:** panel `max-height:92vh` with a sticky header and an internally
  scrolling body; tiles shrunk (150px SVG, `minmax(148px,1fr)` grid, `minmax(128px)`
  under 560px) so several voicings fit without the box overflowing the viewport.
- **Chord-dictionary parity + jazz bonus:** diagrams now render the fretting-hand
  **finger numbers** (1–4) from `chords.json.fingers`, **open (○) / muted (✕)
  markers** above the nut, and the base-fret label — matching a standard chord
  dictionary — with a header **Fingers ⇄ Intervals** segmented control that swaps the
  dot labels to `R/3/5/b7` (the theory view a plain dictionary lacks). `chords.json`
  is now used *alone* for common qualities (clean per-position names + real finger
  data); the curated jazz shells are a fallback only for qualities the library lacks.
  Substitution reasons are parameterized to the actual roots (e.g. "Bbm7 = Db6",
  "B°7 = rootless G7b9"), not fixed examples. Up to **8 shapes**, ordered open/low
  first. `buildDisplayVoicing()` in `chordDiagram.js` builds the exact SVGuitar
  `fingers` array (label choice + `[string,'x']` mutes) from a canonical voicing.
- No new CDN / library / CSP change (leverages the already-vendored `chords.json`
  and `svguitar.umd.js`). SW `SHELL` gains the two new modules; cache `v9`→`v10`.
- Verified headlessly (Chromium, 414×896): `Gm7` → **6 voicings / 4 subs** (was 1),
  `Bbm7/Eb7` → **10 voicings across both chords, 0 blank grids** (was 1 blank box),
  `G7b9` → 4 voicings + Db7/Bdim7/Bm7b5 subs, `Dm11` → 4 voicings + G7sus4 sub. No
  pipeline console errors.

### 18. Drop-2 / Drop-3 Voicing Generator + Fret Position Labels v7.12 (user request)

Positions the app as an advanced/conservatory jazz tool: instead of only the
dictionary shapes, it now *derives* the classic four-note jazz voicings from
theory, so every seventh-chord quality shows real drop-2 and drop-3 grips in all
inversions and string sets, in all 12 keys.

- **Pure generator** `js/dropVoicings.js` (`generate(root, suffix)`): builds the
  four close-position inversions of the chord's four-note core, applies the drop-2
  (2nd voice from top down an octave → adjacent strings) and drop-3 (3rd voice from
  top → one string skipped) transforms, then solves each onto the standard guitar
  string sets (drop-2: 6-5-4-3 / 5-4-3-2 / 4-3-2-1; drop-3: 6-4-3-2 / 5-3-2-1) with
  a compact-fingering search (span ≤ 5). Emits canonical voicings with interval
  labels, a distinct-fret finger heuristic, `group` ('Drop 2'/'Drop 3'), `bass`
  (which tone is lowest) and `stringSet`. Extended/altered qualities resolve to
  their seventh-chord core (`13`→`7`, `m11`→`m7`, …); triads/sus produce none.
  Zero DOM/IO → `tests/dropVoicings.test.js` proves chord spelling, 4 distinct
  tones, playability, the drop-3 string skip, and the drop-2 adjacency across
  qualities and keys.
- **Merged + grouped:** `getRichVoicings` now returns Library shapes (chords.json)
  **plus** generated Drop 2 / Drop 3, deduped by fret signature (library wins), each
  tagged with a `group`. The modal renders one labeled sub-section per group with a
  one-line explanation. A `Cmaj7` now shows ~15 voicings across the three groups.
- **Starting-fret label on every chart** (user request): `renderChordDiagram` draws
  an always-present fret badge (`open` / `Nfr`) in the tile's top-right corner, so
  the neck position is unambiguous even for open-position shapes (SVGuitar only
  prints its own marker for baseFret > 1). The **Fingers ⇄ Intervals** toggle drives
  the generated voicings too (finger heuristic vs. interval labels).
- **Guarantee ≥8 shapes** `js/shapeGenerator.js` (pure): the drop generator only
  covers seventh chords, so triads / 6ths / sus / add9 would otherwise show just the
  4–6 chords.json library shapes. This general enumerator walks each neck window ×
  each contiguous string block, keeps only real playable grips (contiguous sounding
  strings, all required tones present, only chord tones, span ≤ 4, ≤ 4 fingers, ≤ 4
  strings so the standard 5–6 string barre/open shapes stay the library's job), then
  ranks (complete, root-in-bass, fuller, lower) and diversifies across positions.
  `getRichVoicings` tops the Library group up to 8 with these only when
  `library + drops < 8`. `tests/shapeGenerator.test.js` proves spelling, required
  tones, playability, contiguity and position spread. A `C` triad now shows 8 grips
  spread open→10fr.
- No new CDN / library / CSP change. SW `SHELL` gains `js/dropVoicings.js` +
  `js/shapeGenerator.js`; cache `v10`→`v12`. Verified headlessly (Chromium, 414×896):
  `C` 8 / `Cmaj7` 15 / `Dm7` 16 / `G7` 16 voicings, a fret badge on every tile, 0
  blank grids, no pipeline console errors.
- **Next tier (not yet built):** rootless drop-2 of the *extended* upper structures
  (e.g. voicing a 13 as 3-13-b7-9 rather than the 7th core), and drop-2&4. Noted for
  a future pass; the current core covers standard drop-2/drop-3 comping.

### 19. Load-Performance Pass v7.13 (audit + five highest-impact fixes)

Measured in headless Chromium against a gzipping static host at 1.6 Mbit/s / 70 ms RTT /
4x CPU throttle; medians of three runs. Full write-up, including the UX review that
accompanied it, in `docs/PERF_UX_AUDIT_2026-12-03.md`.

| Metric | Before | After |
|---|---:|---:|
| Total first-visit bytes | 393.1 KB | **252.2 KB** (-36%) |
| Requests to `load` | 20 | **11** |
| HTML document transfer | 120.6 KB | **31.7 KB** (-74%) |
| `load` | 2039 ms | **1388 ms** (-32%) |
| DOMContentLoaded | 1613 ms | **1378 ms** (-15%) |
| `responseEnd` | 1312 ms | **~250 ms** |

FCP was already fast (~364 ms) and is unchanged; the app paints its hero early but is not
*usable* until the grid is drawn by script, so DCL and `load` are the meaningful numbers.

1. **WebP backdrop** — `images/bg-parker.jpg` was 229.5 KB, **58% of all first-load bytes**,
   and photographic JPEG does not gzip. `images/bg-parker.webp` is the same 1080x1920 frame
   at q65 = 114.7 KB, exactly half. Declared as a **separate later `body::before` rule**
   using `image-set()`, never folded into the existing shorthand: `image-set()` in the
   multi-layer `background` would invalidate the whole declaration on an engine that cannot
   parse it, taking the opaque-gradient fallback layer with it. As its own rule it is simply
   discarded there and the JPEG rule still applies. The JPEG stays as that fallback.
2. **`js/app.js`** — the single inline `<script>` was 389 KB, **78.8% of index.html**:
   uncacheable apart from the markup, and DCL could not fire until the whole document had
   arrived and all of it had executed. Moved verbatim, `defer`, listed **before** the feature
   modules so the old relative order holds (the inline block ran ahead of them). index.html
   516 KB -> 116 KB. Note this is **not** a byte win on a cold visit (31.2 + 91.1 KB gzipped
   vs 120.1 KB, the two files no longer sharing a compression window) — it buys latency,
   parallelism and cacheability.
3. **Demand-loaded chord-voicings cluster** — ten of the eighteen modules (~84 KB) exist only
   for the voicings modal, reachable through exactly one entry point
   (`openChordVoicingsForSymbol`, two call sites in app.js, no other reference to any of those
   globals). The global is replaced by a shim that loads them sequentially — preserving the
   order `defer` guaranteed — then delegates; the cluster is warmed at idle after `load` so a
   first tap is still instant. `window.loadScriptOnce()` was factored out of the existing CDN
   loader so the new path reuses that single-flight injector instead of duplicating it.
4. **`<link rel="preload" as="script">` for app.js** — extraction *alone* made DCL **worse**
   (1613 -> 1835 ms): app.js sits at the bottom of `<body>`, so it was not discovered until
   78 KB of inline CSS and the whole markup tree had been parsed. The preload starts the
   transfer in the first round trip. `href` must match the tag's URL exactly, query string
   included, or the file is fetched twice. This is what turns change 2 into a win.
5. **Two-tier service worker** — `install` used to `cache.addAll()` 13 modules plus the
   229 KB image, firing ~360 KB of parallel requests on first visit (the SW registers on
   `load`), and `addAll()` is all-or-nothing. Now `CRITICAL_SHELL` (document, app.js,
   manifest, icon) blocks install and `WARM_SHELL` is fetched **one at a time** after
   activation with each failure swallowed. Shell cache `v16` -> `v17`.

**Offline bug found and fixed while testing 5.** The shell registers paths without the
cache-busting query (`./js/app.js`) while the page requests them (`js/app.js?v=7.13`), so
`cache.match()` missed and **the app rendered nothing offline** (0 bars on an offline reload).
The same mismatch was latent for every module in the old shell — all listed without `?v=`,
all requested with it — but extracting the app logic into a versioned file turned a partial
failure into a total one. Fixed with `{ ignoreSearch: true }` on read (safe because `CACHE`
is itself bumped on every shell change) plus a `stripQuery()` normalisation on write so a
versioned asset is not stored twice.

**Two of the audit's expected findings did not hold** and were deliberately not "fixed":
unused CSS is negligible (362 classes, ~12 unreferenced, most of those built dynamically from
string concatenation, plus 8 unused `--space-*` tokens), and there are no duplicate or
render-blocking third-party imports left — AlphaTab/JSZip/SVGuitar, `chords.json` and the
SVGuitar fallback were all already demand-loaded.

**Testing.** Four tests sliced application functions out of `index.html` by source marker.
Rather than edit markers in four files, `tests/appSource.js` exposes `markup`, `app` and a
concatenated `source`, so every existing lookup — markup, CSS or JS — resolves against exactly
the text it did before; one line changed per test file. All 18 test files pass. Verified in a
real browser: chord grid renders, the voicings modal demand-loads and draws 15 diagrams
("BbΔ7 — 15 voicings") with the idle warm pass suppressed, and offline renders all 32 bars.

**Known, pre-existing, unchanged:** `data/chords.json` and the SVGuitar fallback are
deliberately out of the shell, so a first visit that goes offline *before* opening the modal
gets the modal with no diagrams.

**Next, not done:** split the 78 KB render-blocking inline stylesheet (wants a build step
first); split the 67-tune progression data out of app.js so startup parses only dropdown
titles; `immutable` cache headers for `/js/` and `/images/` (host config, a deployment call).

### 20. UX Audit Repairs v7.14 (findings 1-3 of `docs/PERF_UX_AUDIT_2026-12-03.md`)

The three highest-effect findings from the v7.13 UX review, implemented in the order
their code dependencies imply: the count fix first (the tour copy consumes it), then the
self-contained search work, then the tour overlay. Findings 4-12 remain open.

#### 20a. One source of truth for the tune count (finding 1)

The app stated four different facts about itself on one screen: hero "66 Parker heads",
stats bar "67 Tunes", tour card "67 Charlie Parker heads", `<title>` "v7.0" while the
console banner said "v7.1" and the app was v7.13.

- `PARKER_HEAD_COUNT` is captured in `js/app.js` **immediately after the
  `OMNIBOOK_ADDITIONS` merge and before `Object.assign(SONGS, IMPORTED_SONGS)`**. This
  placement is load-bearing: `SONGS` grows at runtime when a user restores imported
  tunes, so a naive `Object.keys(SONGS).length` in the hero would claim "70 Parker
  heads" after three imports. The hero and tour describe the *shipped* songbook; the
  stats bar deliberately stays different and counts the *playable* library, imports
  included.
- `syncTuneCounts()` writes it into every `[data-tune-count]` placeholder. The markup
  ships the correct literal (`67`), so the copy still reads correctly with no JS — the
  sync only keeps it true.
- `APP_VERSION` is the single version string; `<title>` carries none.

#### 20b. Search empty state (finding 2)

A non-matching query used to set the counter to "0 / 67", empty the tune `<select>` to
zero options, and say nothing — a dead end that looked like breakage.

- **Pure core** `searchResultState(rawQuery, matched, total)` in `js/app.js` (markers
  `SEARCH_QUERY_DISPLAY_MAX` … `// SEARCH_STATE_END`) returns
  `{mode:'idle'|'results'|'empty', countText, message, dropdownDisabled}`. No DOM, no
  globals. A pasted paragraph is truncated to `SEARCH_QUERY_DISPLAY_MAX` (40) for
  display; negative/NaN/fractional counts degrade rather than render nonsense. Covered
  by `tests/searchState.test.js`.
- The renderer writes through `textContent` only, so a hostile query can never reach
  `innerHTML` — the core deliberately returns the raw string and leaves escaping to the
  renderer.
- On zero matches the dropdown is **disabled, not emptied**: an empty `<select>` reads
  as breakage, and the tune still in it is the one the lead sheet is actually rendering.
- Three clear paths now converge: the Clear button, `Escape` in the field, and selecting
  a tune from the dropdown all go through `clearSearchBox()`. **The advanced-filter
  buttons do not** — they use `window.__cpResetSearchUi()`, which resets the search
  chrome without repopulating the dropdown. Their own handlers are registered earlier
  and run first, so a full `clearSearchBox()` there would repopulate with the whole
  songbook and silently wipe the filter the user just applied.
- `Escape` is safe to own on the input: both global Escape handlers already bail on
  `e.target.closest('input, …')`.
- `.search-empty` is a wrapping third child of `.search-row` (hence `flex-wrap` on the
  row), so it inherits the row's `data-modes` visibility and needs **no rule of its own
  in the progressive-disclosure cascade**.

#### 20c. First-run tour (finding 3)

The tour dimmed the whole app, highlighted nothing on its intro step, and parked its
card at `bottom:18px` — directly over the sticky global transport, including on the step
describing that transport. The backdrop swallowed every pointer event with no way out
but the Skip button.

- `placeCard(target)` measures the target's box and puts the card on whichever side has
  room, clamped into the viewport; with no target it centres. Replaces the fixed
  `at-top`/`at-bottom` choice, and `cardPos` is gone from `STEPS`.
- `lift()` now scrolls with `behavior:'auto'`, not `'smooth'` — `placeCard()` measures
  immediately afterwards, and a smooth scroll still in flight yields a rect that is
  about to move.
- Placement runs **after** the step's content is in the DOM, because it needs the card's
  real height, which depends on the copy length.
- Untargeted steps (welcome, sign-off) get `.tour-backdrop.soft` (34% vs 72%): the dim
  exists to make a lifted control read, and with no lift it only hides the product.
- Clicking the backdrop ends the tour. A debounced `resize` listener re-places the card,
  since rotating a phone changes which side has room.
- The `.tour-backdrop` class itself is unchanged, so the v7.3 transport key guard
  (`if (document.querySelector('.tour-backdrop')) return;`) still works.

Verified headlessly (Chromium, 1280x900 and 390x844): across all six steps the card
never overlaps its target or the transport and stays fully in viewport; backdrop click
dismisses; 0 console errors. All 19 test files pass. Shell cache `v17` -> `v18`.

### 21. UX Audit Repairs v7.15 (findings 4, 7, 8, 10)

The second repair pass: the four remaining `S`-cost findings. CSS and markup only, plus
one gate in `refreshJournal()`. Findings 5, 6, 9, 11, 12 remain open.

Ordered so each fix lands on the layout the previous one established: **7** restructures
the Tour button's context, **8** is the adjacent breakpoint work, **10** then sizes the
button once in its new context, and **4** is a separate subsystem.

#### 21a. Heading and Tour button share a row (finding 7)
`.tour-btn` was `position:absolute; top:12px; right:12px`, which at 390px put it on top of
the words "Complete Bebop Songbook". Both now sit in a `.card-head` flex row with
`justify-content: space-between`. The `margin: 4px 0 14px` that `.h-mode` carried moved to
the wrapper so the gap below the heading is unchanged. `.card` keeps `position: relative`
— harmless, and other things may now rely on it.

#### 21b. Mode nav is 2x2 on small screens (finding 8)
Below 560px the four uppercase labels no longer fit on one line and `flex-wrap` left
JOURNAL alone, centred, on a second row. `@media (max-width: 560px) { nav.mode-nav {
display: grid; grid-template-columns: 1fr 1fr; } }` — written as `nav.mode-nav` (0,1,1),
**not** `.mode-nav`, so it keeps outranking the `[data-modes~="all"] { display: revert }`
reveal exactly as the base rule does. Also removed a dead `.mode-nav-btn { flex: 1 1 120px }`
that the very next rule overrode.

#### 21c. Touch targets (finding 10)
Measured before: `<summary>` rows 18px, the Sound and Feel selects 19px, the view
segmented control 24px, the Tour button 24px. All now >= 44px under
`@media (pointer: coarse), (max-width: 560px)` — `pointer: coarse` as well as width,
because a tablet at 820px is a touch device the width query alone would miss, and a
desktop mouse does not need 44px rows.

`details.panel summary` became `display:flex; align-items:center` **unconditionally** so a
min-height centres its label rather than stranding it at the top. That meant the
disclosure triangle could no longer space itself with the two trailing spaces in
`content:'▶  '` — as a flex item that whitespace does not render — so the content is now
`'▶'`/`'▼'` plus `margin-right: 6px`.

#### 21d. Journal zero state (finding 4)
Export CSV and Backup were fully enabled above an empty table that still rendered its
`Date / Tune / Key / BPM / Time` header row — clicking produced an empty file.
`refreshJournal()` now gates both on `sessions.length > 0`, shows a
`.prerequisite-hint` reading "Nothing to export yet", and hides `#pjTableHead` so the
empty state reads as "nothing here yet" rather than "a table failed to load".

A follow-up from Codex review on PR #174: gating the buttons exposed a latent coupling —
`refreshJournal()` did not run on store-A writes, so the gate could deny access to a real
session. See the v7.15 note on tracking both stores.

**Restore is deliberately NOT gated.** The audit's heading called these "three export
actions", but Restore is an *import*: merging a backup into an empty journal is precisely
its use case, and disabling it at zero sessions would lock a returning user out of their
own data.

The two buttons also ship `disabled` in the markup, since zero sessions is the correct
assumption until `refreshJournal()` has read the stores — otherwise there is a flash of
enabled controls that export nothing.

Verified headlessly (Chromium): at 390x844 with touch, heading/Tour no longer intersect,
the nav is a 2-column grid with 2 buttons per row, and the smallest summary, both selects,
the segmented tabs and the Tour button all measure 44px; at 600px the nav is still flex.
The Journal round trip (0 sessions -> write one -> reload) re-enables both buttons, hides
the hint, restores the header row and downloads a real `cp_practice_log.csv`. All 19 test
files pass. Shell cache `v18` -> `v19`.

### 22. UX Audit Repairs v7.16 (findings 5, 6, 9, 11, 12 — the audit closed)

The last five findings. Ordered outside-in — which modes show what, then how you
move between modes, then how one mode's content is arranged — so each step's
verification survived the next. All twelve findings of
`docs/PERF_UX_AUDIT_2026-12-03.md` are now implemented.

**The single root cause behind three of them.** `.stats-bar`, `.search-row` and
`.playback-options-row` each declared their own `display: flex` and each computed
as `block`, because every one of them also carried `data-modes`. The stats bar's
six `.stat-pill` **`<div>`**s therefore stacked as full-width rows — 152px of an
844px phone. The transport escaped only by accident: its children are inline-level,
so a block container still laid them out in a row.

Two distinct collisions, both at equal specificity and both decided by source
order, which is why the existing `nav.mode-nav` note did not cover them:

| Element | Loses to | Why |
|---|---|---|
| `.stats-bar` (line 320) | `[data-modes~="all"]{display:revert}` (1540) | both (0,1,0), reveal is later |
| `.playback-options-row` (1420) | `[data-modes]{display:none}` (1535) | both (0,1,0), hide is later |
| `.global-transport` (1551) | *nothing* — it **beats** the hide at 1535 | both (0,1,0), its rule is later |

That third row is the important one: `.global-transport` **outranked the base hide**,
so retagging its markup could never have hidden it in Journal. Both directions are
now stated explicitly at (0,3,1).

#### 22a. Header chrome scoped to the modes that use it (finding 11)
`#statsBar`, `.search-row`, `details.filter-panel` and `#importPanel` moved from
`data-modes="all"` to `"learn practice improvise"`. Journal reclaims **321px**.
The `.controls` row holding `#tuneSel` / `#keySel` is deliberately **not** retagged:
the journal is per-tune and `practiceStart()` fires on tune change, so the user must
still see and change the active tune there. The audit's list of four was well chosen.

#### 22b. Stats bar reads as chips (finding 6)
With the cascade fixed: **152px → 88px** on a phone, **~230px → 25px** (one row) on
desktop; distance to the search field 492px → 428px. `B 12 / I 33 / A 22` is now
`12 Beginner · 33 Intermediate · 22 Advanced`, the colour cue moved to a small
`.stat-dot` so the chunky `.diff-*` badges the dropdown uses are untouched, and the
pills became `<span>`s — inline-level degrades to a wrapped row rather than six
stacked blocks if the flex rule is ever lost again.

The audit also proposed collapsing the bar behind a disclosure under 480px. **Not
done, deliberately:** at 88px (10% of the viewport) that is machinery for a problem
the specificity fix removed.

**This also repaired v7.14's search empty state**, which had never been a flex item:
`.search-empty{flex:1 0 100%}` was inert inside a `block` parent and only looked
right by accident. It now genuinely occupies its own row.

#### 22c. Journal's dead transport removed (finding 9)
137px of sticky bar (not ~70px — it wraps on a phone) holding three disabled
buttons, an em dash, and C&R + Stand still live. Hidden outright in Journal.

**Hiding it would have created a worse bug than it fixed.** `#gtStandModeBtn` is the
*only* toggle for Stand mode and `setActiveMode` never released it, so a user who
entered Stand mode and switched to Journal would have been stranded in a
stripped-down view with no way out. `setActiveMode` now releases Stand mode and any
running Call & Response when entering Journal, by clicking their own buttons so the
existing handlers own the teardown (wake lock, timers, `aria-pressed`, status text).

#### 22d. The tablist keeps its promise (finding 5)
Four `role="tab"` buttons, no `tabindex`, arrow keys dead. Implemented as **roving
tabindex + Left/Right/Home/End**, not downgraded to `aria-pressed`: the deep-link
router and the R2 two-tier nav work both rely on these being tabs.

Two deliberate choices:
- **Manual activation.** Arrows move focus only; Enter/Space selects. Automatic
  activation is the other half of the ARIA pattern and is wrong here —
  `setActiveMode` stops all playback and re-renders, so arrowing *past* a tab to
  reach another would kill the user's audio in passing. Verified: the mode stays
  `learn` while focus traverses all four tabs.
- **ArrowUp/ArrowDown are not claimed.** The default orientation is horizontal, and
  below 560px this nav is a 2x2 grid on a phone, where swallowing them would break
  page scrolling for exactly the keyboard users the fix is for.

The traversal rules are the pure `rovingTabTarget(key, current, count)` (markers
`MODE_TABLIST_KEYS_START` / `_END`), covered by `tests/modeTablist.test.js`:
wrapping, Home/End, unowned keys returning `null`, and degenerate `count`/`current`
degrading rather than producing `NaN`.

#### 22e. Playback Options grouped (finding 12)
14 inputs across two containers with no headings, now three `.pb-group`s —
**Tempo** / **Form & Loop** / **Ear Training** — each a `role="group"` labelled by
its `.h-sub` heading. Every id, class, `aria-label`, `title` and inline style is
carried over verbatim; no handler wiring changed.

- **`.h-sub` did not exist.** CLAUDE.md § 7c has claimed a three-tier
  `.h-mode` / `.h-panel` / `.h-sub` scale since v7.3 and the audit said to reuse it,
  but only the first two were ever written. Now defined.
- **`.playback-options-row` → `.pb-row`**, named for what it is rather than where it
  sat; all three group rows carry `.controls .pb-row`.
- **`.pb-field`** wraps each label with the control it names. Without it they are
  independent flex items and the row can wrap between them — which is how "Bars:"
  came to sit beside Modulate labelling nothing whenever the loop target is not
  "Bar Range" and its inputs are hidden. The loop-bars field is now shown and
  hidden as one element.
- **Cost, stated plainly:** the panel grows **423px → 562px** on a 390px phone.
  Splitting one long row into three labelled ones costs vertical space. Packing
  rules claw back 114px of that (`.controls` forces `flex:1` and `min-width:160px`,
  fitting only two items per line; inside `.pb-row` children size to content). On
  desktop it is **319px with every group on one line**. The panel sits below the
  fold in a mode whose above-the-fold chrome just got 64px shorter, so Learn is
  roughly net-neutral on a phone while Journal is **458px lighter**.

Verified headlessly (Chromium, 390x844 with touch and 1280x900): 29 assertions on
the phone, 18 on desktop, 0 console errors, including regression checks on findings
1, 2, 7, 8 and 10. All 20 test files pass. Shell cache `v19` -> `v20`.

---

---

## Files Modified / Added

| File | Description |
|------|-------------|
| `index.html` | All features above; ~8,000 lines. Single entry point. |
| `images/bg-parker.jpg` | Optimized (1080×1920, 224 KB) Charlie Parker photo used as the app background backdrop (v7.10) |
| `js/pitch-processor.js` | AudioWorklet YIN pitch detection processor |
| `js/pitchScoring.js` | Pitch scoring model — grades detected notes against bar's harmonic context |
| `js/tempoRamp.js` | Tempo ramp model — creeps BPM up/down per loop pass |
| `js/silentBars.js` | Silent bars mask generator — 5 modes for ear training |
| `js/callResponse.js` | Call & response matcher — streaming pitch matcher against target sequence |
| `js/bebopGroove.js` | Pure bebop rhythm-section engine — swing/walking-bass/comp event plan per bar (v7.9) |
| `tests/bebopGroove.test.js` | Unit tests for bebopGroove (swing, approach tone, guide tones, determinism) |
| `service-worker.js` | PWA cache-first service worker |
| `manifest.json` | PWA manifest (name, icons, display mode) |
| `icons/icon.svg` | Treble clef SVG app icon |
| `tests/practiceEnhancements.test.js` | Unit tests for pitchScoring, tempoRamp, silentBars, callResponse |
| `js/practiceStore.js` | Pure practice-session reconciliation — normalizes both store shapes, merges + dedupes into one timeline (R4) |
| `js/referenceAudio.js` | Pure validation for user-uploaded reference audio (accept/reject by type, extension, size) (R5.1) |
| `tests/referenceAudio.test.js` | Unit tests for referenceAudio.isAcceptableAudio |
| `tests/practiceStore.test.js` | Unit tests for practiceStore normalize/merge/dedupe/idempotency |
| `js/dropVoicings.js` | Pure drop-2/drop-3 generator — close-position inversions → drop transforms → string-set fretboard mapping (v7.12) |
| `tests/dropVoicings.test.js` | Unit tests — chord spelling, playability, drop-3 string skip, drop-2 adjacency across keys/qualities (v7.12) |
| `js/chordVoicingsModal.js` | + voicing-type grouping (Library/Drop 2/Drop 3) and per-tile starting-fret badge (v7.12) |
| `js/shapeGenerator.js` | Pure general voicing enumerator — playable 3–4 string grips across the neck; tops the Library group up to ≥8 shapes for triads/6ths/sus etc. (v7.12) |
| `tests/shapeGenerator.test.js` | Unit tests — spelling, required tones, playability, contiguity, position spread (v7.12) |
| `js/voicingLibrary.js` | Pure voicing normalizer — chords.json positions → canonical interval-labeled voicings, merge/dedupe/validate (v7.11) |
| `js/chordSubstitutions.js` | Pure reharmonization engine — tritone / diminished / half-dim / ii–V / m11⇄7sus4 / relative subs (v7.11) |
| `js/chordDataService.js` | + `getRichVoicings()` merges jazz shells + VoicingLibrary; legacy path retained (v7.11) |
| `js/chordDiagram.js` | Renderer hardened to draw legacy flat-`frets` positions, not just tuple voicings (v7.11) |
| `js/chordVoicingsModal.js` | Rebuilt: per-chord blocks (ii–V pairs), clickable substitutions panel, sticky header (v7.11) |
| `js/chordVoicingsInit.js` | + `splitCompoundSymbol()` (ii–V pair vs slash-bass), assembles voicings + subs payload (v7.11) |
| `tests/voicingLibrary.test.js` | Unit tests — midi-reconstruction proof, corrupt-grip rejection, dedupe/limit (v7.11) |
| `tests/chordSubstitutions.test.js` | Unit tests — tritone/dim/half-dim, m11⇄7sus4, relative, enharmonic roots (v7.11) |
| `tests/chordVoicingsInit.test.js` | Unit tests — ii–V pair vs slash-bass disambiguation (v7.11) |
| `js/app.js` | **New (v7.13)** — the application logic, extracted verbatim from the inline `<script>` that was 78.8% of index.html |
| `images/bg-parker.webp` | **New (v7.13)** — 114.7 KB WebP backdrop, half the JPEG; the JPEG stays as the `image-set()` fallback |
| `tests/appSource.js` | **New (v7.13)** — shared source loader (`markup` / `app` / `source`) for the four tests that slice functions out of the app by source marker |
| `docs/PERF_UX_AUDIT_2026-12-03.md` | **New (v7.13)** — load-performance audit with before/after measurements, plus the ranked UX review |
| `tests/searchState.test.js` | **New (v7.14)** — unit tests for the pure `searchResultState()` core behind the tune-search empty state |
| `tests/modeTablist.test.js` | **New (v7.16)** — unit tests for the pure `rovingTabTarget()` traversal core behind the mode tablist's arrow-key navigation |
| `CLAUDE.md` | This file |

---

## Key Implementation Notes

### `const` vs `window.*`
Top-level `const` declarations in a `<script>` tag are NOT properties of `window`. Accessing them via `window.SONGS`, `window.NOTE_IDX` etc. returns `undefined`. Always access them directly by name from code in the same script scope.

### AlphaTab Module Pattern
`alphaTabNotationModule` is an IIFE that captures `NOTE_IDX`, `SONGS`, `canonicalTuneTitle`, and `TITLE_ALIAS_MAP` from the enclosing scope. All transposition and key-lookup logic must use direct variable access, not `window.*` guards.

### Fretboard Engine String Mapping
`STRING_NOTES = ['E','B','G','D','A','E']` where index 0 = high E (display row 0, top). Engine string number = `6 - si` (display row index). So high E = engine string 6, low E = engine string 1.

### Practice Journal Weighted Random
The `#randomTune` click handler is registered with `{capture: true}` and calls `e.stopImmediatePropagation()` to fire before the original bubble-phase handler. It only acts when session data exists; otherwise it passes through. A `MutationObserver` on `#tuneSel` re-runs `annotateDropdown()` whenever `populateTuneDropdown()` rebuilds the options.

### Service Worker Cache Version
Increment `CACHE = 'cp-songbook-vN'` in `service-worker.js` whenever any app shell file changes. The activate handler deletes all caches not matching the current version string.

### v7.3 Progressive Disclosure — Why `display: revert`
The `[data-modes]` CSS system starts every tagged element at `display: none` and then, via `body[data-active-mode="learn"] [data-modes~="learn"] { display: revert; }`, restores the browser default for the active mode. Feature panels use `.is-disarmed` to hide and remove it when armed. There is no unconditional `.is-armed { display: revert }`: that used to expose panels in unrelated modes. The lead-sheet switcher disarms the inactive tabpanel, and both tabpanels are eligible in Learn and Practice. Any display rules for flex rows must name the modes they belong to; a generic `body[data-active-mode]` selector leaks them into Journal/Improvise. Empty reference-audio rows remain hidden.

### Phase 1 navigation repair (2026-09-23)
- `#alphatab-container` now allows Learn and Practice, matching the visible Grid/Notation/Tab switcher. `switchView()` rejects invalid values and toggles both tabpanels with disarm classes, not an inline `display:none` on `#sheet`.
- The locked Resonance prompt switches to Learn **and** the chord grid before scrolling to the bar picker. Programmatic mode/view changes emit `cp:navigation` so the deep-link hash stays current, without overwriting a shared hash during startup.
- The PWA shell cache advances to `v13`. Phase 2 initialization coordination remains separate: the current first-party `defer` scripts, inline main script, lazy CDN loader, and IndexedDB entry points need an explicit readiness contract before a centralized coordinator can be installed safely. Preserve lazy CDNs or clearly account for startup cost and offline behavior when implementing that phase.

### Scale Library and structural audit follow-up (2026-09-23)
- `body.stand-mode details:not(.scale-lib)` keeps the 25-scale library available in Improvise. `#openScaleLibraryBtn` opens and scrolls to it from immediately below the mode tabs, including in Stand mode.
- Scale entries are native buttons with `aria-pressed`. Selection reuses the existing fretboard SVG instead of rebuilding it before repainting.
- Learn's global transport now routes to AlphaTab when Notation/Tab is selected; view and mode changes stop hidden notation playback and the transport label/state follows the active view.
- The current structural findings, confirmed behavior, and phased recommendations are in `docs/STRUCTURAL_AUDIT_2026-09-23.md`. Shell cache `v14`. Phase 2 coordinator remains proposed, not implemented.

### Notation request ordering and Scale Library pitch context (2026-09-23)
- Both AlphaTab score download paths abort superseded requests and check an incrementing request ID before calling `api.load()`/`api.tex()` or showing a fetch error. This covers delayed network responses that arrive after a newer selection even if the abort is ignored. The Heads player also keeps the most recent requested action while its AlphaTab CDN script is still loading; imports and lick previews invalidate an earlier head download.
- The main notation player invalidates pending downloads when a tune has no transcription, the user returns to Grid, or the page unloads. A key change during score loading starts a new request using the new key.
- Selecting a Scale Library entry sets `activeScalePractice` to its exact pitch classes. The microphone's in-scale meter uses that scale and resets when the practice context changes. Bar chord/guide-tone scoring runs only in bar context; `lastBarData` remains available to Resonance and other chord tools. Selecting a bar or rendering a different lead sheet restores bar context.
- `tests/notationRace.test.js` exercises delayed responses, stale errors, and first-use CDN retries; `tests/scaleScoring.test.js` checks the visible scale against microphone feedback and the return to bar scoring. Service-worker shell cache `v15`. The Phase 2 initialization coordinator is still a separate task.

### Scale Library key and fretboard label views (2026-09-23)
- `#libraryKey` is an independent tonic selector inside the Improvise Scale Library. It offers all 12 pitch classes plus useful sharp/flat enharmonic spellings; it does not rewrite the tune or lead-sheet key. Catalog notes stay in C reference as source data. `transposeLibraryNotes()` shifts their pitch classes and diatonic letters into the selected key (for example, C♯ major uses E♯/B♯, G♭ major uses C♭). When a double accidental would be required, it uses a short chromatic enharmonic instead. Each scale card updates its note list when the key changes.
- Choosing a scale paints the cached fretboard with those exact note names, plays the transposed pitches, and sets the microphone's in-scale pitch classes. `libraryScaleFrequencies()` derives ascending notes from the selected tonic so E♭ major does not drop back to C4 after B♭4. Changing the key with a selected scale repaints the board and changes the mic target without autoplaying an overlapping scale run.
- Three `data-lib-label` controls select **Note names**, **Intervals** (`R`, `b2`, `3`, etc.), or **Scale steps** (the index of each pitch in the selected scale, repeating at the octave). The interval view retains the source scale's chromatic spelling: Major Bebop G# reads `#5`, while Harmonic Minor Ab reads `b6`, even though both have pitch class 8 in C. A six-note whole-tone scale uses 1–6, seven-note scales use 1–7, and eight-note bebop scales use 1–8. Repainting for a label change preserves the mic meter when the scale pitches are unchanged; color coding stays relative to the selected root. The SVG grid is reused, not reconstructed.
- `tests/scaleLibrary.test.js` checks all 25 catalog scales in 17 root spellings, selected-key changes, fretboard view controls, and ascending playback in every key. `tests/scaleScoring.test.js` checks the labels, repeated steps, enharmonic fret labels, and mic continuity. Shell cache `v16`.

### v7.3 Global Transport — Router-Not-Replacer Pattern
The global transport bar never reimplements audio pipelines. `routePlay()` / `routeStop()` call `.click()` on the pre-existing legacy buttons (`#playBtn`, `#headPlayBtn`, `#atMainPlayBtn`, `#resonancePlayBtn`, etc.), which keep their original handlers intact. The legacy buttons themselves are hidden (`display:none`) so users only see the unified transport, but their handlers keep firing exactly as before. Same principle for BPM / Speed: the global inputs write into the legacy inputs and `dispatchEvent()` the corresponding `input` / `change` event so downstream code (metronome, tempo trainer, AlphaTab `api.playbackSpeed`) reacts as it always did.

### v7.3 Duplicate-ID Fix — Renamed, Not Merged
The two `<details>` panels sharing `id="practicePanel"` served different features (session tracker vs drills / suggestions). The fix renames the second to `id="practiceDrillsPanel"` rather than merging the panels, so both features stay intact and the two references in JS (`stopSession`'s refresh gate + the lazy-render `toggle` listener) point at the correct element.

### v7.13 — where the app's JavaScript lives now
`index.html` no longer contains the application logic; it is `js/app.js`, loaded with
`defer` and listed **before** the feature modules so the old execution order holds. Two
consequences for future edits: (a) a change to app behaviour goes in `js/app.js`, while CSS
and markup stay in `index.html`; (b) **bump the `?v=` on the `<script defer src="js/app.js">`
tag AND the matching `<link rel="preload">` together** — if they differ, the file is fetched
twice. Tests that need the app's source text use `tests/appSource.js`, not `index.html`.

### v7.13 — the lazy-loading boundary
There are now two demand-loading mechanisms in `<head>`, sharing one single-flight injector:
`window.loadCdnLib(name)` for the three SRI-pinned CDN libraries, and `window.loadScriptOnce(src)`
for same-origin files. The chord-voicings cluster uses the latter behind a shim on
`window.openChordVoicingsForSymbol`. **Adding a module to that cluster means adding it to
`window.VOICING_MODULES` in index.html and to `WARM_SHELL` in the service worker — not a
`<script defer>` tag.** The cluster stays valid only while `app.js` reaches it through that
single entry point; a new direct reference to `ChordParser`, `ChordDataService` et al. from
app.js would break it silently at startup.

### v7.16 — ANY element with `data-modes` needs its display rule mode-scoped
This generalises the `nav.mode-nav` note below, which only ever covered one element.
The rule: **if an element carries `data-modes` and needs a `display` other than its
browser default, that display must be restated at (0,3,1) naming the exact modes the
markup is tagged for.** Three elements were silently broken by not doing this —
`.stats-bar` and `.search-row` rendered as `block`, and `.playback-options-row` too.

Two different collisions produce it, both at equal (0,1,0) specificity and both
decided by source order:
- an element tagged `"all"` loses to `[data-modes~="all"]{display:revert}` (line
  ~1540), which is an **unconditional** reveal, not a mode-scoped one;
- an element declared *before* `[data-modes]{display:none}` (line ~1535) loses to
  that hide.

And the inverse, which bit finding 9: `.global-transport` is declared *after* line
1535, so it **beats** the base hide and renders in every mode no matter what its
tag says. Retagging its markup alone did nothing. Both directions are now pinned
explicitly, so its visibility no longer depends on where the base cascade sits in
the file.

A generic `body[data-active-mode]` prefix is **not** a fix — it reveals the element
in every mode, including the ones finding 11 just removed it from. Name the modes.

### v7.16 — a label and its control must be one flex item
`.pb-field` wraps each label with the control it names inside `.pb-row`. As separate
flex items the row can wrap between them, which is how "Bars:" ended up beside
Modulate labelling nothing whenever `#loopTargetSel` is not `bars` and its inputs
are hidden. Anything added to Playback Options that has a visible label belongs in a
`.pb-field`, and anything conditionally hidden should be hidden **by its field**,
not by its individual inputs.

### v7.16 — entering Journal must release Stand mode and Call & Response
Journal hides the whole transport, and `#gtStandModeBtn` is the **only** toggle for
Stand mode. Before v7.16 `setActiveMode` never released it, so entering Journal
while Stand mode was on would strand the user in a stripped-down view with no way
out. `setActiveMode` now clicks both buttons off when `mode === 'journal'` — clicks,
not direct state writes, because `exitStandMode` lives in another IIFE and the
handlers own the real teardown (wake lock, timers, `aria-pressed`, status text).
**Any new control added to the global transport that holds resources needs the same
release**, or hiding the bar makes it unreachable rather than merely idle.

### v7.16 — the roving tab stop follows FOCUS, not aria-selected
`setRovingTabStop(tabs, idx)` puts `tabindex="0"` on whichever tab is **focused**
and `-1` on the rest. Driving it from `aria-selected` alone looks equivalent and is
not: with manual activation the focused tab and the selected tab are different
elements while the user is arrowing, so the focused tab kept `tabindex="-1"` and
Tab from it jumped back to the still-selected tab instead of leaving the tablist
(Journal selected, Home, Tab landed on Journal again; Learn selected, End,
Shift+Tab returned to Learn). Caught by Codex review on PR #175.

`setActiveMode` also writes the tab stop, from the selection — that is consistent,
not a second source of truth, because selecting a tab also focuses it (a click, or
Enter/Space on an arrow-focused tab).

### v7.16 — the mode tablist uses MANUAL activation, on purpose
Arrow keys move focus; Enter/Space selects. Do not "fix" this to automatic
activation (select on focus), which the ARIA tablist pattern also permits:
`setActiveMode` stops all playback and re-renders, so arrowing past a tab on the way
to another would kill the user's audio in passing. ArrowUp/ArrowDown are
deliberately left unclaimed so page scrolling still works where the nav is a 2x2
grid. The traversal rules are pure and tested — change `rovingTabTarget`, not the
listener.

### v7.15 — responsive rules for nav.mode-nav must keep the element selector
Any rule that changes `nav.mode-nav`'s `display`, in a media query or not, must be written
as `nav.mode-nav` (0,1,1) and not `.mode-nav` (0,1,0). At (0,1,0) it ties with
`body[data-active-mode="x"] [data-modes~="all"] { display: revert }` and loses on source
order, collapsing the tablist back to `block`. The same note already covers the base rule.

### v7.15 — the Journal's export gate must track BOTH practice stores
`refreshJournal()` reads `cpGetAllSessions()`, which merges `cp_practice_v1` (store A,
written by `practiceEnd()`) and `cp_practice_db` (store B, the journal's own). But it used
to *run* only at init, after a store-B write, and after Restore. Once Export/Backup became
gated on `sessions.length > 0`, that gap stopped being cosmetic: a session written only to
store A — `practiceEnd()` fires on `visibilitychange`, `pagehide` and `beforeunload` — left
the buttons disabled over data that really existed, until a reload. Found by Codex review
on PR #174.

Two triggers now close it, and both are needed:
- `practiceEnd()` calls `window.__cpRefreshJournal()` after its write, for the case where
  the user is already sitting in Journal when the store-A write lands.
- A `cp:navigation` listener refreshes whenever Journal becomes the active mode, covering
  every other write path.

**Any new write to either store needs one of these.** Adding a third store, or a new
`dbAdd` path, without refreshing leaves the same false "Nothing to export yet".

### v7.15 — Journal Restore is not an export
`refreshJournal()` disables `#pjExportBtn` and `#pjExportJsonBtn` at zero sessions.
`#pjImportJsonBtn` (Restore) must stay enabled: it is an import, and restoring a backup
into an empty journal is exactly when a user needs it.

### v7.14 — the tune count has two correct values, not one
`PARKER_HEAD_COUNT` (captured in `js/app.js` right after the `OMNIBOOK_ADDITIONS` merge,
**before** `Object.assign(SONGS, IMPORTED_SONGS)`) is the count of *bundled* Parker heads
and is what the hero and the guided tour must use. `Object.keys(SONGS).length` read later
is the *playable library* including the user's imported tunes, and is what the stats bar
must use. They are deliberately different numbers; do not "unify" them. Any new copy that
states a head count belongs in a `[data-tune-count]` span, which `syncTuneCounts()` fills.

### v7.14 — two different ways to clear the tune search
`clearSearchBox()` resets the field **and repopulates the dropdown**; it backs the Clear
button, Escape in the field, and selecting a tune. `window.__cpResetSearchUi()` resets only
the search chrome. The advanced-filter buttons must use the latter: their own click
handlers are registered earlier in `js/app.js` and therefore run first, so repopulating
here would overwrite the filtered dropdown they just built and silently discard the user's
filter.

### v7.13 — service worker cache keys
`cacheFirst()` reads with `{ ignoreSearch: true }` and writes through `stripQuery()`. The shell
lists paths **without** `?v=`; the page requests them **with** it. Do not "fix" this by adding
query strings to the shell lists — the cache name is bumped on every shell change, which is what
makes collapsing the query safe.

---

## Current Song Count

| Source | Count |
|--------|-------|
| Core SONGS object | 22 |
| OMNIBOOK_ADDITIONS | 45 |
| **Total unique tunes** | **67** |

---

---

## Version Timeline

| Version | Date | Highlights |
|---------|------|------------|
| 7.0 | 2026-04 | Baseline PRO Edition — 22 core SONGS, chord grid, fretboard, Resonance Engine |
| 7.1 | 2026-05 | Accessibility & UX pass — skip link, ARIA live regions, toasts, keyboard shortcuts |
| 7.2 | 2026-05 | AlphaTab notation + Guitar Pro loader; Parker Heads Library grows to 66 tunes; PWA + pitch detection |
| 7.3 | 2026-07-21 | UX refactor (PR #148) — workflow modes, unified global transport, standardized `aria-pressed` toggles, duplicate-ID fix, prerequisite hints, toast aria-live tiering |
| **7.4** | **2026-08-21** | **Real-time practice enhancements** — tempo ramp, silent bars, look-ahead guide tones, beat pulse, call & response, stand mode, per-chorus modulation, pitch scoring |
| **7.5** | **2026-09-09** | **Deep-link routing (R1)** — `{mode, tune, key, view}` serialized to `location.hash`; bookmarkable, refresh-durable, shareable state; router-not-replacer, `+128 / −0` in `index.html` |
| **7.6** | **2026-09-09** | **Two-tier nav disambiguation (R2)** — lead-sheet view tabs demoted to a labeled segmented control subordinate to the mode nav; `#sheet` given `role="tabpanel"`; CSS + markup only |
| **7.7** | **2026-09-09** | **R3+R4+R5** — first-run guided tour; practice-journal store reconciliation (`js/practiceStore.js`) + JSON backup/restore; per-tune YouTube/Spotify reference link-outs (CSP-safe) |
| **7.8** | **2026-09-09** | **R5.1** — upload your own MP3 as a per-tune reference recording; stored device-local per tune in IndexedDB, played inline via `blob:` (`js/referenceAudio.js`) |
| **7.9** | **2026-09-13** | **Bebop swing groove engine** — data-driven `js/bebopGroove.js`: walking bass with chromatic approach to the next root, tempo-adaptive swing, humanized/varied comping, feel selector (Medium/Up-tempo/Ballad). Native, CSP-safe analogue of werckmeister styles |
| **7.10** | **2026-09-13** | **"After Hours" photo backdrop** — Charlie Parker performance photo (`images/bg-parker.jpg`, 1080×1920, 224 KB) folded into the existing fixed `body::before` backdrop under a readability tint; original gradient retained as load-failure fallback. CSS + asset + SW shell (`v8`→`v9`) only; no CSP change |
| **7.11** | **2026-09-14** | **Chord voicings & substitutions overhaul** — pure `js/voicingLibrary.js` (chords.json → canonical interval-labeled voicings, validated/deduped, several per chord across the neck) + `js/chordSubstitutions.js` (tritone / diminished / half-dim / ii–V / m11⇄7sus4 / relative reharms). Fixes blank-grid + "1 voicing" + dropped-ii–V bugs; clickable subs panel; modal cut-off fixed. Finger numbers + ○/✕ markers + Fingers⇄Intervals toggle. SW `v9`→`v10`. No new CDN/CSP |
| **7.12** | **2026-09-14** | **Drop-2 / Drop-3 generator** — pure `js/dropVoicings.js` derives the four close-position inversions, applies drop-2/drop-3, maps to standard string sets (all 12 keys, all seventh qualities). Modal groups Library/Drop 2/Drop 3; every chart gets an always-on starting-fret badge. Plus `js/shapeGenerator.js` guarantees ≥8 shapes for triads/6ths/sus (tops up the Library group). `Cmaj7` → ~15 voicings, `C` triad → 8. SW `v10`→`v12`. No new CDN/CSP |
| Phase 1 | 2026-09-23 | Workflow/view visibility and deep-link synchronization repair; shell cache `v13`. Phase 2 coordinator scoped but not implemented. |
| Scale access | 2026-09-23 | Scale Library available in Stand mode and one tap from Improvise; reusable fretboard SVG; Learn notation transport routing; shell cache `v14` |
| Score ordering | 2026-09-23 | Stale notation/head downloads guarded; library scale controls mic in-scale feedback; shell cache `v15` |
| Scale keys and views | 2026-09-23 | Library tonic selector transposes fretboard, card notes, audio, and mic target; note/interval/scale-step labels; shell cache `v16` |
| **7.13** | **2026-12-03** | **Load-performance pass** — WebP backdrop (-114.8 KB), 389 KB inline script extracted to `js/app.js` + preloaded, chord-voicings cluster demand-loaded (-10 requests), two-tier service worker. First-visit bytes -36%, requests 20 -> 11, `load` -32%. Fixed an offline-breaking SW cache-key mismatch. Shell cache `v17` |
| **7.14** | **2026-12-03** | **UX audit repairs 1-3** — one derived source of truth for the tune count (captured before imported tunes merge into `SONGS`, so the hero cannot inflate); search empty state with a pure, tested core, a Clear button and Escape-to-clear, dropdown disabled rather than emptied; guided tour repositioned beside its target instead of over the sticky transport, soft dim on untargeted steps, backdrop click dismisses. Shell cache `v18` |
| **7.16** | **2026-12-03** | **UX audit repairs 5, 6, 9, 11, 12 — the audit is closed.** One root cause behind three of them: any element carrying `data-modes` loses its own `display` rule to the progressive-disclosure cascade, so the stats bar, the search row and the playback options row all computed as `block`. Stats bar 152px -> 88px on a phone and 25px on desktop, difficulty levels spelled out; header chrome and the dead 137px transport removed from Journal (-458px) after first closing the Stand-mode trap that hiding the bar would have created; the mode tablist gets roving tabindex and arrow keys with manual activation; Playback Options becomes three labelled `role="group"` sections. Shell cache `v20` |
| **7.15** | **2026-12-03** | **UX audit repairs 4, 7, 8, 10** — heading and Tour button share a flex row instead of overlapping at 390px; mode nav becomes a 2x2 grid below 560px instead of orphaning Journal; touch targets raised from 18-24px to 44px under `pointer: coarse` or narrow widths; Journal's Export/Backup gated on having sessions (Restore deliberately not), with the column header hidden in the empty state. Shell cache `v19` |

---

## Chord Voicing Subsystem — Key Implementation Notes (v7.11)

- **Data source of truth:** `data/chords.json` (vendored tombatossals DB) is the
  primary voicing source — several real voicings per chord. `js/jazzChordDatabase.js`
  now only contributes curated shell/drop-2 grips *on top*, it no longer shadows the
  library.
- **Fret geometry:** a `chords.json` position's `frets` value `N` is *relative* to
  `baseFret` → `absFret = (N===0) ? 0 : baseFret + N - 1`. Standard-tuning open MIDI is
  `[40,45,50,55,59,64]` (low E→high E). Interval label = `(pitch%12 - rootPc + 12) % 12`
  indexed into `INTERVAL_LABELS`. `tests/voicingLibrary.test.js` proves this by
  reconstructing the DB's own `midi` array.
- **Validation, not trust:** the DB has occasional mis-filed positions. Every voicing
  is checked against `ALLOWED_INTERVALS[quality]`; anything with an out-of-chord note
  is dropped. Add a quality to that map when introducing a new suffix.
- **ii–V vs slash bass:** `splitCompoundSymbol` treats `X/Y` as two chords only when
  `Y` carries its own quality (`Bbm7/Eb7`); a bare note (`C/G`) is a bass → voice `X`.
- **Canonical voicing shape** consumed by the renderer:
  `{ name, baseFret, fingers:[[stringNum(6=lowE..1=hiE), absFret, label?]], barres:[], source }`.
  `renderJazzVoicing` converts absFret→relative (`absFret - baseFret + 1`).

---

*Last updated: 2026-12-03 (v7.16 UX audit repairs 5, 6, 9, 11, 12 — see `docs/PERF_UX_AUDIT_2026-12-03.md`. **All 12 findings of that audit are now implemented.**)*
