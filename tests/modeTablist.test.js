'use strict';

/**
 * Unit tests for rovingTabTarget() — the pure traversal core behind the mode
 * tablist's arrow-key navigation (UX audit finding 5). Sliced out of js/app.js
 * by source marker, matching the pattern the other app-source tests use.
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
vm.runInContext(section('// MODE_TABLIST_KEYS_START', '// MODE_TABLIST_KEYS_END'), ctx);
const { rovingTabTarget } = ctx;

assert.strictEqual(typeof rovingTabTarget, 'function', 'rovingTabTarget is sliceable');

const N = 4; // Learn, Practice, Improvise, Journal

// ── forward traversal wraps ─────────────────────────────────────────────────
assert.strictEqual(rovingTabTarget('ArrowRight', 0, N), 1, 'Right: 0 -> 1');
assert.strictEqual(rovingTabTarget('ArrowRight', 2, N), 3, 'Right: 2 -> 3');
assert.strictEqual(rovingTabTarget('ArrowRight', 3, N), 0, 'Right wraps the last tab to the first');

// ── backward traversal wraps ────────────────────────────────────────────────
assert.strictEqual(rovingTabTarget('ArrowLeft', 3, N), 2, 'Left: 3 -> 2');
assert.strictEqual(rovingTabTarget('ArrowLeft', 1, N), 0, 'Left: 1 -> 0');
assert.strictEqual(rovingTabTarget('ArrowLeft', 0, N), 3, 'Left wraps the first tab to the last');

// ── Home / End are absolute, from anywhere ──────────────────────────────────
for (let i = 0; i < N; i++) {
  assert.strictEqual(rovingTabTarget('Home', i, N), 0, `Home from ${i} -> first`);
  assert.strictEqual(rovingTabTarget('End', i, N), N - 1, `End from ${i} -> last`);
}

// ── keys we do NOT own return null, so the event is left alone ──────────────
// ArrowUp/ArrowDown matter most: the nav is a 2x2 grid below 560px, and
// claiming them would break page scrolling on a phone.
for (const key of ['ArrowUp', 'ArrowDown', 'Enter', ' ', 'Tab', 'Escape',
                   'PageUp', 'a', '', undefined, null]) {
  assert.strictEqual(rovingTabTarget(key, 1, N), null, `"${key}" is not a traversal key`);
}

// ── degenerate tab counts never produce NaN or an out-of-range index ────────
for (const bad of [0, -1, 1.5, NaN, Infinity, '4', null, undefined]) {
  assert.strictEqual(rovingTabTarget('ArrowRight', 0, bad), null,
    `count ${String(bad)} yields no target`);
}

// ── a single tab is a legal list: every traversal key stays put ─────────────
for (const key of ['ArrowRight', 'ArrowLeft', 'Home', 'End']) {
  assert.strictEqual(rovingTabTarget(key, 0, 1), 0, `${key} on a 1-tab list stays at 0`);
}

// ── an out-of-range or junk `current` degrades to the first tab, never NaN ──
for (const bad of [-1, N, N + 10, 2.5, NaN, '2', null, undefined]) {
  const right = rovingTabTarget('ArrowRight', bad, N);
  const left  = rovingTabTarget('ArrowLeft', bad, N);
  assert.strictEqual(right, 1, `current ${String(bad)} treated as 0, Right -> 1`);
  assert.strictEqual(left, N - 1, `current ${String(bad)} treated as 0, Left -> last`);
  assert.ok(Number.isInteger(right) && Number.isInteger(left), 'never NaN');
}

// ── every result is always a valid index ────────────────────────────────────
for (const key of ['ArrowRight', 'ArrowLeft', 'Home', 'End']) {
  for (let i = 0; i < N; i++) {
    const r = rovingTabTarget(key, i, N);
    assert.ok(Number.isInteger(r) && r >= 0 && r < N,
      `${key} from ${i} returns an in-range index, got ${r}`);
  }
}

console.log('modeTablist tests passed');
