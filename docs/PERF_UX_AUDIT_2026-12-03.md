# Load-Performance & UX Audit — 3 December 2026

Two pieces of work: **Task 1**, a load-performance audit of the shipped app with the
five highest-impact fixes implemented; **Task 2**, a UX review of the interface and
navigation, ranked and costed, with nothing implemented.

Measurements come from headless Chromium against a local static host that gzips text
assets (what GitHub Pages, Netlify and Cloudflare all do), throttled to **1.6 Mbit/s,
70 ms RTT, 4× CPU slowdown** — a mid-range phone on decent mobile data. Every figure
below is the **median of three runs**. The service worker is disabled for these runs so
they measure a genuine first visit.

---

## Task 1 — Load performance

### Result

| Metric | Before | After | Change |
|---|---:|---:|---:|
| **Total bytes, first visit** | 393.1 KB | 252.2 KB | **−140.9 KB (−36%)** |
| **HTTP requests to `load`** | 20 | 11 | **−45%** |
| **HTML document transfer** | 120.6 KB | 31.7 KB | **−74%** |
| **`load` event** | 2039 ms | 1388 ms | **−651 ms (−32%)** |
| **DOMContentLoaded** | 1613 ms | 1378 ms | **−235 ms (−15%)** |
| **`responseEnd` (HTML fully received)** | 1312 ms | ~250 ms | **−81%** |
| First Contentful Paint | 364 ms | ~390 ms | flat (within noise) |
| Console errors | 0 | 0 | — |

All 18 test files pass. The app was additionally exercised in a real browser: the chord
grid renders, the voicings modal opens and draws 15 diagrams, and the app still works
fully offline through the service worker.

**FCP did not improve, and that is the honest headline.** The app already painted its
hero quickly; what was slow was becoming *usable*. The chord grid is drawn by
JavaScript, so the meaningful milestone is DOMContentLoaded, and the real prize is the
32% cut to `load` and the 36% cut to bytes.

### What the audit found

Ranked by measured contribution to the first visit.

| # | Finding | Evidence | Fixed |
|---|---|---|:--:|
| 1 | `images/bg-parker.jpg` was 229.5 KB — **58% of all first-load bytes**, and JPEG does not gzip (229.5 → 221.3 KB) | network trace | ✅ |
| 2 | 389 KB of application JavaScript inlined into `index.html` — **78.8% of the document** | byte census | ✅ |
| 3 | 18 deferred script requests, **10 of them (84 KB) only used by the chord-voicings modal** | call-graph analysis | ✅ |
| 4 | After extraction, `app.js` is discovered only at the bottom of `<body>`, so its download starts late | measured DCL regression to 1835 ms | ✅ |
| 5 | Service-worker install fired ~360 KB of parallel pre-cache requests on first visit | `SHELL` list | ✅ |
| 6 | Service worker cached `./js/app.js` but the page requested `js/app.js?v=…` → **cache miss, offline broken** | offline reload rendered 0 bars | ✅ |
| — | Unused CSS | 362 classes, ~12 unreferenced, nearly all false positives | n/a |
| — | Duplicate CDN/vendor JS | already fixed in an earlier pass | n/a |

Two of the brief's suspicions did **not** hold, and it is worth saying so rather than
inventing work:

- **Unused CSS is a non-issue.** Of 362 classes in the 78 KB inline stylesheet, only 12
  never appear elsewhere, and most of those (`toast-success`, `vl-tag-ct`, …) are built
  dynamically from string concatenation. Eight unused custom properties
  (`--space-1`…`--space-6`) are a few hundred bytes. There is no meaningful win here.
- **There are no duplicate or render-blocking third-party imports left.** AlphaTab,
  JSZip and SVGuitar are already demand-loaded behind `window.loadCdnLib()` with SRI
  intact; `data/chords.json` (377 KB) and the 337 KB local SVGuitar fallback are already
  lazy. An earlier pass did this work well.

---

### The five changes

#### 1 · Re-encode the backdrop photo as WebP — −114.8 KB

`images/bg-parker.jpg` was the single largest asset on the first visit, larger than the
HTML document, and as a photographic JPEG it is incompressible: gzip took it from
229,521 to 221,294 bytes. At the same pixel dimensions (1080×1920, so no resolution
regression on high-DPI screens) WebP at quality 65 produces **114,730 bytes — exactly
half**.

It is declared as a **separate, later CSS rule** rather than folded into the existing
`background` shorthand:

```css
body::before{ background: …, url('images/bg-parker.jpg') center top / cover no-repeat, …; }
/* later rule */
body::before{ background: …, image-set(url('…webp') type('image/webp'),
                                       url('…jpg')  type('image/jpeg')) …; }
```

**Why not one declaration.** `image-set()` inside the multi-layer shorthand would
invalidate the *entire* declaration on any engine that cannot parse it — taking down the
opaque gradient that is deliberately kept as the bottom layer so the backdrop degrades
gracefully when the photo fails (offline first visit, 404, CSP). As its own later
declaration it is simply discarded there and the JPEG rule still applies. The JPEG stays
in the repo as that fallback.

#### 2 · Extract the 389 KB inline script to `js/app.js` — the structural fix

78.8% of `index.html` was one `<script>` block. Three consequences:

- the HTML response was 120 KB gzipped and `responseEnd` did not arrive until **1312 ms**;
- not one byte of application logic could be cached independently of the markup, so any
  copy change re-shipped the whole engine;
- DOMContentLoaded could not fire until the full document had arrived *and* 389 KB of
  script had been parsed and executed.

Moved verbatim to `js/app.js`, loaded with `defer` and listed **before** the feature
modules so the previous relative order is preserved (the inline block ran ahead of them).
`defer` still guarantees execution before DOMContentLoaded, and the file touches the DOM
only from inside handlers, never at top level — so running after the parser finishes is
equivalent to running at the old position. `index.html` drops from **516 KB to 116 KB**
(31.7 KB on the wire), and `responseEnd` from 1312 ms to ~250 ms.

**This change does not save bytes on a cold first visit** — 31.2 + 91.1 KB gzipped is
about 2 KB *more* than the 120.1 KB single document, because the two files no longer
share a compression window. It buys latency, parallelism and cacheability: on every
subsequent release where only markup or copy changes, returning visitors re-download
31 KB instead of 120 KB.

Four tests sliced application functions out of `index.html` by source markers. Rather
than edit markers in four files, a shared `tests/appSource.js` exposes `markup`, `app`
and a concatenated `source`, so every existing lookup — markup, CSS or JavaScript —
resolves against exactly the text it did before. One line changed per test file.

#### 3 · Demand-load the chord-voicings cluster — −10 requests, −84 KB

Ten of the eighteen modules exist solely to service the chord-voicings modal: the chord
parser, voicing library, drop-2/drop-3 and general shape generators, substitution engine,
data service, diagram renderer, modal and its initialiser. They were fetched on every
visit, including the many sessions that never tap a chord.

The entire cluster is reachable through **exactly one entry point** —
`openChordVoicingsForSymbol()`, called from two click/keyboard handlers in `app.js`, with
no other reference to any of those globals. That makes it a clean lazy boundary. The
global is replaced by a shim that loads the ten modules sequentially (preserving the order
`defer` guaranteed), then delegates. The call sites already tolerated an async open,
because the modal's own heavy dependencies were demand-loaded already.

A shared `window.loadScriptOnce()` was factored out of the existing CDN loader so the new
path reuses the same single-flight injector instead of duplicating it.

The cluster is also **warmed at idle** after `load`, so a first tap is instant without
costing anything at startup. Verified both ways: with the warm pass suppressed, 0 voicing
modules load at startup and all 10 arrive on click, with the modal rendering
"BbΔ7 — 15 voicings".

#### 4 · Preload `app.js` — −457 ms DCL

Extraction alone made DOMContentLoaded *worse* (1613 → 1835 ms): `app.js` sits at the
bottom of `<body>`, so the browser did not discover it until it had parsed 78 KB of
inline CSS and the whole markup tree, and it then competed with the remaining scripts.

```html
<link rel="preload" href="js/app.js?v=7.13" as="script"/>
```

in `<head>` starts the transfer in the first round trip, in parallel with the document.
The `href` matches the tag's URL exactly, query string included, or the file is fetched
twice. DCL lands at 1378 ms — better than both the extracted-only state and the original.
This is the change that turns #2 from a refactor into a win.

#### 5 · Rebalance the service worker, and fix an offline bug it exposed

`install` pre-cached 13 modules plus the 229 KB backdrop with `cache.addAll()`. The SW
registers on `window.load`, so that burst landed while the page was still settling, and
`addAll()` is all-or-nothing — one flaky response failed the whole install.

Now two tiers: `CRITICAL_SHELL` (document, `app.js`, manifest, icon) blocks install;
`WARM_SHELL` (everything else, voicing cluster included) is fetched **one request at a
time** after activation, each failure swallowed. Offline coverage is unchanged; the
contention and the all-or-nothing fragility are gone.

Testing this surfaced a **real bug**: the shell registers paths without cache-busting
query strings (`./js/app.js`) while the page requests them (`js/app.js?v=7.13`), so
`cache.match()` missed, the offline fetch failed, and **the app rendered nothing
offline** — 0 bars on an offline reload. The same mismatch was latent for every module in
the old shell (all listed without `?v=`, all requested with it); extracting the app logic
into a versioned file turned a partial failure into a total one. Fixed with
`{ ignoreSearch: true }` on read, which is safe because `CACHE` is itself bumped on every
shell change, plus a `stripQuery()` normalisation on write so a versioned asset is not
stored twice. Offline now renders all 32 bars and opens the modal.

> Known, pre-existing limitation, unchanged: `data/chords.json` and the SVGuitar fallback
> are deliberately excluded from the shell, so on a first visit that goes offline *before*
> ever opening the modal, the modal opens with no diagrams. Open it once online and both
> are cached.

### Files touched

| File | Change |
|---|---|
| `index.html` | 516 KB → 116 KB; WebP backdrop rule; `app.js` preload; voicings cluster loader; 18 → 9 script tags |
| `js/app.js` | **new** — application logic, extracted verbatim |
| `images/bg-parker.webp` | **new** — 114.7 KB, replaces a 229.5 KB JPEG |
| `service-worker.js` | two-tier shell; sequential warm pass; `ignoreSearch` + `stripQuery` cache fix; `v16` → `v17` |
| `tests/appSource.js` | **new** — shared source loader for the four source-slicing tests |
| `tests/{navigation,notationRace,scaleLibrary,scaleScoring}.test.js` | one line each |

### Worth doing next, not done here

- **Split the 78 KB inline stylesheet.** It is render-blocking and a large share styles
  panels that only exist in Journal/Improvise, the tour overlay and the modal. Real win,
  but maintaining a critical/non-critical split by hand in a no-build project is
  error-prone; it wants a build step first.
- **Split the song data.** A large share of `app.js` is the 67-tune progression data,
  while startup needs only the titles for the dropdown. Fetching progressions per tune
  would cut the startup parse substantially.
- **Long-cache headers.** Now that `app.js` is a separate versioned file, an
  `immutable` cache header on `/js/` and `/images/` would make repeat visits nearly free.
  This needs host config (`_headers`, `.htaccess`), which is a deployment decision.

---

## Task 2 — UX review

Reviewed in a browser at 1280×900 and at iPhone 13 width, across all four modes, as both
a first-run and a returning visitor. Nothing in this section has been implemented.

Ranked by **effect on users**. "Cost" is implementation complexity; **every item ranked
S or M is a local change — none requires restructuring the app.**

> **Status update (v7.16). All twelve findings are now implemented** — **1, 2, 3** in
> v7.14 (CLAUDE.md § 20), **4, 7, 8, 10** in v7.15 (§ 21), and **5, 6, 9, 11, 12** in
> v7.16 (§ 22). The text below is left as written at review time.
>
> **Three corrections the implementation found, recorded so the review is not trusted
> over the code:**
>
> 1. *Finding 4* calls Export CSV, Backup and Restore "three export actions". Restore is
>    an *import* and was deliberately left enabled at zero sessions — restoring a backup
>    into an empty journal is exactly its use case. The finding's own fix text already
>    said "disable Export/Backup", which is what shipped.
> 2. *Finding 6* diagnosed the stacked stats bar as a missing layout rule. The rule was
>    already there: `.stats-bar` declares `display:flex` and computed as `block`, because
>    carrying `data-modes` put it behind the progressive-disclosure cascade at equal
>    specificity. The same bug silently affected `.search-row` and
>    `.playback-options-row`, neither of which the review flagged. The measured figure was
>    also 152px, not ~480px — 480px is roughly the distance to the search field, which the
>    fix cut to 428px.
> 3. *Finding 9* measured the dead transport at "~70px"; on a 390px phone it wraps to
>    **137px**. More importantly, the recommended fix — "hide the transport in Journal" —
>    would have created a worse bug: `#gtStandModeBtn` is the only toggle for Stand mode,
>    so hiding the bar strands anyone who entered Stand mode first. That had to be fixed
>    before the finding could be.
>
> *Finding 12* told us to reuse "the existing `.h-sub` heading class". It did not exist —
> CLAUDE.md documented the three-tier scale in v7.3 but only two tiers were written. It is
> defined now.

### Severity 1 — users are actively misled or blocked

**1 · The app states three different facts about itself on one screen.** `S`
The hero reads "66 Parker heads", the stats bar directly beneath computes "67 Tunes", the
tour card says "67 Charlie Parker heads", and `<title>` says "v7.0" while the console
logs "v7.1" and the app is v7.12. On first run the hero and the tour card contradict each
other *simultaneously and visibly*.
→ *Impact:* for a design-literate audience this is the cheapest possible credibility
loss — it reads as unmaintained.
→ *Fix:* the stats bar already derives its count; template the hero line and the tour copy
from the same expression and drop the version from `<title>`.

**2 · Searching for something that does not exist produces silence.** `S`
Typing a non-matching query sets the counter to "0 / 67" and empties the tune `<select>`
to zero options. There is no empty state, no "no matches" message, and no way to clear
the field other than selecting and deleting the text.
→ *Impact:* the primary way into 67 tunes can reach a dead end that looks like breakage.
→ *Fix:* an inline "No tunes match *zzzz*" with a Clear button; keep the `<select>`
disabled rather than empty.

**3 · The first-run tour dims the entire app and points at nothing.** `M`
Step 1 anchors a card to the bottom-centre, overlapping the sticky transport and the tune
selector, while the backdrop dims everything behind it and no element is highlighted. A
new user's first impression is an unreadable screen with a floating box. The backdrop also
intercepts all pointer events — it blocked an automated click during this audit, which is
exactly what it does to an impatient user who wants to skip straight to a tune.
→ *Impact:* worst possible moment for friction; it gates the whole product.
→ *Fix:* no dim on the intro step (or a much lighter one), anchor it to the mode nav it is
describing, and make a backdrop click dismiss the tour.

**4 · Journal offers three export actions that export nothing.** `S`
With 0 sessions, **Export CSV**, **Backup** and **Restore** are fully enabled above an
empty table that still renders its `Date / Tune / Key / BPM / Time` header row.
→ *Impact:* clicking produces an empty file or nothing at all — a classic false
affordance, and the app already has the right pattern elsewhere.
→ *Fix:* reuse the existing `.prerequisite-hint` pattern from the Section Lick panel:
disable Export/Backup at zero sessions with "Nothing to export yet". Hide the table header
when the empty state shows. (The empty-state copy itself — "No sessions yet — generate a
lead sheet to begin tracking" — is good and should stay.)

### Severity 2 — significant friction or broken expectations

**5 · The mode nav claims to be a tablist but ignores arrow keys.** `M`
All four buttons carry `role="tab"` inside a `role="tablist"`, with `aria-selected`
correctly maintained — but all four have `tabindex="0"` and pressing → on a focused tab
does nothing. ARIA's tablist pattern promises a roving tabindex and arrow-key movement;
the markup makes that promise to assistive tech and the implementation does not keep it.
→ *Impact:* screen-reader and keyboard users are told to use a navigation method that
silently fails. Sighted mouse users are unaffected, which is why it has survived.
→ *Fix:* either implement roving tabindex + Left/Right/Home/End (~20 lines), or drop to
plain buttons with `aria-pressed` and keep Tab-to-each. Both are correct; the second is
smaller and matches the toggle-pill pattern already used elsewhere.

**6 · The stats bar consumes the entire first screen on mobile.** `S`
Six items render as full-width stacked rows: ~230 px on desktop and **~480 px of an
844 px phone viewport**, before any actionable control. Three of them are bare badges —
`B 12`, `I 33`, `A 22` — with no legend anywhere near them.
→ *Impact:* a phone user scrolls past half a screen of undecoded statistics to reach the
search field. The difficulty abbreviations are meaningless on first encounter.
→ *Fix:* `display:flex; flex-wrap:wrap` so they sit as inline chips; spell out
"12 Beginner · 33 Intermediate · 22 Advanced"; collapse behind a disclosure under 480 px.

**7 · The Tour button overlaps the panel heading at phone width.** `S`
At 390 px the absolutely-positioned "❓ Tour" control sits on top of the words "Complete
Bebop Songbook".
→ *Impact:* visibly broken layout on the most common viewport class.
→ *Fix:* put the heading and the button in one flex row with `justify-content: space-between`
instead of absolute positioning.

**8 · The mode nav wraps 3 + 1, orphaning Journal.** `S`
At 390 px, Learn/Practice/Improvise fill the first row and Journal sits alone, centred, on
a second.
→ *Impact:* breaks the visual claim that these are four peers; reads as a layout bug.
→ *Fix:* `grid-template-columns: 1fr 1fr` below ~560 px for a 2×2 block.

**9 · Journal keeps a dead transport bar pinned to the screen.** `S`
Switching to Journal correctly disables Play/Stop/Loop (`disabled`, 40% opacity,
`cursor: not-allowed` — the disabled state itself is well done) and reduces the label to
"—". But C&R and Stand stay live, and ~70 px of sticky real estate is permanently occupied
by controls that cannot do anything, with a dash where the explanation should be.
→ *Impact:* the user has to work out for themselves that nothing is wrong. An em dash is
not an error message.
→ *Fix:* hide the transport in Journal via the existing `data-modes` mechanism, or replace
it with the one useful action in that context — "Start a practice session".

### Severity 3 — polish, but cheap

**10 · Touch targets below the minimum.** `S`
Measured in the live page: `<summary>` rows ("Advanced Filters", "Import Tune") are **18 px**
tall, the Sound and Feel selects **19 px**, the Chord Grid / Notation / Tab segmented
control **24 px**, the Tour button **24 px**. WCAG 2.5.8 sets 24 px as the floor and
44 px is the platform convention.
→ *Fix:* `min-height: 44px` on interactive rows and selects at phone width. No layout
restructuring — these are already full-width rows with spare vertical room.

**11 · Mode-irrelevant chrome never gets disclosed away.** `M`
The stats bar, tune search, "Advanced Filters" and "Import Tune" render identically in
Journal, where none of them applies.
→ *Impact:* dilutes the main virtue of the mode system — each mode should feel like a
focused workspace.
→ *Fix:* the `data-modes` mechanism already exists and is well built; it simply was not
extended to the header cluster. Tag those four elements.

**12 · Playback Options is eleven controls with no internal grouping.** `M`
A tab-order walk through that panel passes BPM, Show Scales, Loop target, count-in, Tempo
Trainer, Metronome, Silent bars, Feel, Tempo Ramp, Look Ahead and Modulate as one flat
run of peers — mixing tempo, structure, ear-training and harmony concerns.
→ *Impact:* the app's genuinely distinctive features (tempo ramp, silent bars, modulation)
are invisible in the noise.
→ *Fix:* three labelled sub-groups — *Tempo* · *Form & Loop* · *Ear Training* — using the
existing `.h-sub` heading class. Markup and CSS only.

### Ranking summary

| # | Issue | Effect | Cost | Local fix? / status |
|---|---|---|---|---|
| 1 | Three contradictory self-descriptions | High | S | ✅  **fixed v7.14** |
| 2 | Search dead end, no empty state | High | S | ✅  **fixed v7.14** |
| 3 | First-run tour dims everything, points at nothing | High | M | ✅  **fixed v7.14** |
| 4 | Journal exports enabled with zero data | High | S | ✅  **fixed v7.15** |
| 5 | `role="tab"` without arrow keys | Med-High | M | ✅  **fixed v7.16** |
| 6 | Stats bar eats the mobile first screen | Medium | S | ✅  **fixed v7.16** |
| 7 | Tour button overlaps heading at 390 px | Medium | S | ✅  **fixed v7.15** |
| 8 | Mode nav wraps 3 + 1 | Medium | S | ✅  **fixed v7.15** |
| 9 | Dead transport bar in Journal | Medium | S | ✅  **fixed v7.16** |
| 10 | Touch targets 18–24 px | Medium | S | ✅  **fixed v7.15** |
| 11 | Mode-irrelevant header chrome | Low-Med | M | ✅  **fixed v7.16** |
| 12 | Playback Options ungrouped | Low-Med | M | ✅  **fixed v7.16** |

**Nothing here requires an overhaul.** Items 1, 2, 4, 6, 7, 8, 9 and 10 are CSS and copy
changes plus a handful of `disabled` attributes — a single focused pass. Items 3, 5, 11
and 12 are contained JavaScript or markup changes within existing, well-built mechanisms
(`data-modes`, `.prerequisite-hint`, the tour IIFE). The architecture is not the problem;
these are the edges that were never finished.

### What is already good, and should not be touched

The mode system, the router-not-replacer transport, the demand-loading discipline, the
disabled-state styling, the Journal empty-state copy, the skip link (correctly the first
tab stop), the deep-link hash, and the `aria-pressed` toggle-pill pattern are all sound.
Several findings above are simply existing good patterns that were not applied everywhere.
