'use strict';

// Bump this string whenever the app shell changes to force cache refresh.
const CACHE = 'cp-songbook-v17';

// ── Two-tier shell ─────────────────────────────────────────────────────────
// Pre-caching the whole shell at install used to fire ~360 KB of parallel
// requests the moment the page finished loading on a first visit — the SW
// registers on `load`, so those fetches landed while the browser was still
// settling the page and competed for the same connection. Splitting it means a
// first visit pays only for what offline rendering genuinely needs, and the
// rest is warmed once, sequentially, after activation.
//
// CRITICAL: the smallest set that renders the app offline. Install blocks on it.
const CRITICAL_SHELL = [
  './',
  './index.html',
  './js/app.js',          // the application logic, extracted out of index.html
  './manifest.json',
  './icons/icon.svg',
];

// WARM: everything else worth having offline. Fetched one at a time after
// activation, and individually fault-tolerant — unlike cache.addAll(), which is
// all-or-nothing, so a single flaky response used to fail the entire install.
//
// Deliberately excluded from BOTH tiers:
//   · js/svguitar.umd.js (337 KB) — only the offline fallback for the unpkg
//     copy, used by the chord-voicings modal. Cached on first real use by the
//     same-origin cache-first rule below.
//   · data/chords.json (369 KB) — same reasoning; fetched lazily and only when
//     a chord is missing from the in-memory jazz voicing DB.
//   · images/bg-parker.jpg — superseded by the WebP at half the bytes; it
//     survives only as an image-set() fallback for engines without WebP, which
//     fall back to the gradient backdrop offline.
const WARM_SHELL = [
  './images/bg-parker.webp',
  // startup modules
  './js/resonanceEngine.js',
  './js/pitchScoring.js',
  './js/tempoRamp.js',
  './js/silentBars.js',
  './js/callResponse.js',
  './js/referenceAudio.js',
  './js/practiceStore.js',
  './js/bebopGroove.js',
  './js/pitch-processor.js',
  // chord-voicings cluster — demand-loaded in the page, still wanted offline
  './js/chordParser.js',
  './js/jazzChordDatabase.js',
  './js/voicingLibrary.js',
  './js/dropVoicings.js',
  './js/shapeGenerator.js',
  './js/chordSubstitutions.js',
  './js/chordDataService.js',
  './js/chordDiagram.js',
  './js/chordVoicingsModal.js',
  './js/chordVoicingsInit.js',
];

// Pinned CDN asset URLs whose responses should be cached on first use.
// Locked to exact versioned URLs (matching the SRI-protected <script> tags in
// index.html) so the SW never caches an unpinned or unexpected CDN resource.
const CDN_ASSETS = new Set([
  'https://cdn.jsdelivr.net/npm/@coderline/alphatab@1.8.3/dist/alphaTab.min.js',
  'https://cdn.jsdelivr.net/npm/@coderline/alphatab@1.8.3/dist/soundfont/sonivox.sf2',
  'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js',
  'https://unpkg.com/svguitar@1.7.1/dist/svguitar.umd.js',
]);

// ── Cache-first strategy ────────────────────────────────────────────────────
// Serve from cache immediately when available; populate cache on network hit.
// Appropriate for versioned assets and CDN resources that don't change often.
/**
 * The cache key for a request: same-origin assets lose their ?v= cache-buster,
 * cross-origin (pinned CDN) requests are passed through untouched.
 * @param {Request} request
 * @returns {Request|string}
 */
function stripQuery(request) {
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.search) return request;
  url.search = '';
  return url.href;
}

function cacheFirst(request) {
  return caches.open(CACHE).then(cache =>
    // ignoreSearch: the shell is registered without cache-busting query strings
    // ('./js/app.js') while the page requests them ('js/app.js?v=7.13'). Without
    // this the lookup misses every versioned asset, the offline fetch fails, and
    // the app renders nothing offline. Collapsing the query is safe because the
    // CACHE name is itself bumped on every shell change, so a stale entry is
    // evicted rather than served under a new ?v=.
    cache.match(request, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.status === 200 && response.type !== 'error') {
          // Store under the query-less URL so a cache-busting ?v= does not
          // create a second copy alongside the shell's entry — the read above
          // ignores the query anyway, so the two would be redundant. Every
          // same-origin request here is a static file; no query is meaningful.
          cache.put(stripQuery(request), response.clone());
        }
        return response;
      }).catch(() => {
        // Network failed and nothing in cache — return a minimal offline response
        // for navigation requests so the browser doesn't show a blank error page.
        if (request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return Response.error();
      });
    })
  );
}

// ── Install: pre-cache the app shell ───────────────────────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CRITICAL_SHELL))
      .then(() => self.skipWaiting())  // activate immediately without waiting for tab reload
  );
});

// ── Activate: evict caches from previous versions ──────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())  // take control of existing tabs immediately
      .then(() => warmShell())
  );
});

// Warm the non-critical shell one request at a time. Sequential on purpose: a
// parallel burst here is exactly what used to steal bandwidth from the page.
// Each failure is swallowed so a single bad response cannot abort the rest.
function warmShell() {
  return caches.open(CACHE).then(cache =>
    WARM_SHELL.reduce(
      (chain, url) => chain.then(() =>
        cache.match(url).then(hit => hit ? undefined : fetch(url).then(
          res => (res && res.status === 200 && res.type !== 'error')
            ? cache.put(url, res.clone())
            : undefined
        )).catch(() => undefined)
      ),
      Promise.resolve()
    )
  );
}

// ── Fetch: route requests through the cache ────────────────────────────────
self.addEventListener('fetch', event => {
  const { request } = event;

  // Only intercept GET requests
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Same-origin requests (index.html, /js/, /docs/ GP files, /icons/) → cache-first
  if (url.origin === self.location.origin) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Pinned CDN requests (alphaTab, SoundFont, JSZip, SVGuitar) → cache-first.
  // Only the exact versioned URLs are cached; any other CDN path passes through.
  // These are fetched lazily on first use and cached for offline playback thereafter.
  if (CDN_ASSETS.has(url.href)) {
    event.respondWith(cacheFirst(request));
  }
  // All other cross-origin requests (e.g. GitHub API calls) pass through unchanged.
});
