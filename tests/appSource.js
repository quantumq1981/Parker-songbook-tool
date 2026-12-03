'use strict';
/**
 * Shared source loader for the tests that exercise application logic by slicing
 * named functions out of the app's own source text.
 *
 * That logic used to live in one inline block inside index.html, so those tests
 * read the HTML file directly. It now lives in a separate script file, while the
 * CSS and markup assertions still belong to the HTML. `source` is the two files
 * concatenated, so every existing lookup — markup, CSS, or JavaScript — resolves
 * against exactly the text it did before, with no per-test marker changes.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const markup = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');

module.exports = { markup, app, source: markup + '\n' + app };
