'use strict';

/**
 * Unit tests for searchResultState() — the pure core behind the tune-search
 * empty state (UX audit finding 2). Sliced out of js/app.js by source marker,
 * matching the pattern the other app-source tests use.
 */

const assert = require('assert');
const vm = require('vm');
const source = require('./appSource').source;

function section(start, end) {
  const a = source.indexOf(start), b = source.indexOf(end, a);
  assert(a >= 0 && b > a, `Missing code section: ${start}`);
  return source.slice(a, b);
}

const ctx = { module: {}, console };
vm.createContext(ctx);
vm.runInContext(section('const SEARCH_QUERY_DISPLAY_MAX', '// SEARCH_STATE_END'), ctx);
const { searchResultState } = ctx;
// Top-level `const` does not become a property of the context's global object
// (the same `const` vs `window.*` rule CLAUDE.md documents), so read it through
// the lexical scope of a second script in the same context.
const SEARCH_QUERY_DISPLAY_MAX = vm.runInContext('SEARCH_QUERY_DISPLAY_MAX', ctx);

assert.strictEqual(typeof searchResultState, 'function', 'searchResultState is sliceable');

// ── idle: no query ──────────────────────────────────────────────────────────
for (const empty of ['', '   ', null, undefined]) {
  const s = searchResultState(empty, 67, 67);
  assert.strictEqual(s.mode, 'idle', `"${empty}" is idle`);
  assert.strictEqual(s.countText, '', 'idle shows no counter');
  assert.strictEqual(s.message, '', 'idle shows no message');
  assert.strictEqual(s.dropdownDisabled, false, 'idle leaves the dropdown usable');
}

// ── results: at least one match ─────────────────────────────────────────────
const hit = searchResultState('blues', 7, 67);
assert.strictEqual(hit.mode, 'results');
assert.strictEqual(hit.countText, '7 / 67');
assert.strictEqual(hit.message, '', 'a hit shows no empty-state message');
assert.strictEqual(hit.dropdownDisabled, false, 'a hit leaves the dropdown usable');

// ── empty: zero matches is the bug this fixes ───────────────────────────────
const miss = searchResultState('zzzz', 0, 67);
assert.strictEqual(miss.mode, 'empty');
assert.strictEqual(miss.countText, '0 / 67');
assert.strictEqual(miss.message, 'No tunes match “zzzz”', 'names the query back');
assert.strictEqual(miss.dropdownDisabled, true, 'dropdown is disabled, not emptied');

// query is echoed trimmed, exactly as typed otherwise
assert.strictEqual(
  searchResultState('  Donna Lee  ', 0, 67).message,
  'No tunes match “Donna Lee”', 'leading/trailing space is trimmed');

// ── boundary: a pasted paragraph must not blow out the row ──────────────────
const long = 'x'.repeat(500);
const truncated = searchResultState(long, 0, 67);
const quoted = truncated.message.slice('No tunes match “'.length, -1);
assert.strictEqual(quoted.length, SEARCH_QUERY_DISPLAY_MAX,
  `display query is capped at ${SEARCH_QUERY_DISPLAY_MAX} chars`);
assert.ok(quoted.endsWith('…'), 'truncation is marked with an ellipsis');

// exactly at the cap is NOT truncated
const exact = 'y'.repeat(SEARCH_QUERY_DISPLAY_MAX);
assert.strictEqual(searchResultState(exact, 0, 9).message,
  'No tunes match “' + exact + '”', 'no ellipsis at exactly the cap');

// ── boundary: nonsense counts must not produce nonsense text ────────────────
assert.strictEqual(searchResultState('q', -3, 67).mode, 'empty', 'negative matches read as empty');
assert.strictEqual(searchResultState('q', 0, 0).countText, '0 / 0', 'a zero library still formats');
assert.strictEqual(searchResultState('q', 2.7, 67).countText, '2 / 67', 'non-integers are floored');
assert.strictEqual(searchResultState('q', NaN, NaN).countText, '0 / 0', 'NaN degrades to zero');

// ── the query is never interpolated as markup anywhere in the core ──────────
const hostile = searchResultState('<img src=x onerror=alert(1)>', 0, 67);
assert.ok(hostile.message.includes('<img src=x onerror=alert(1)>'),
  'the core returns the raw string; escaping is the renderer’s job via textContent');

console.log('✅ searchState: all assertions passed');
