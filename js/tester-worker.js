// Runs the live tester off the main thread. A pattern with catastrophic
// backtracking can spin for minutes; the page terminates this worker after a
// timeout instead of freezing.

import { buildRegex, findMatches, markMatches, escapeHtml } from './regex.js';

const MAX_LINES = 500;
const MAX_MATCHES = 500;

function testLines(pattern, flags, text) {
  const re = buildRegex(pattern, flags);
  const lines = text.split(/\r?\n/).slice(0, MAX_LINES);
  let passed = 0;
  const items = lines.map((line) => {
    const m = re.exec(line);
    const ok = m !== null;
    if (ok) passed++;
    const html = ok ? markMatches(line, [{ index: m.index, text: m[0] }]) : escapeHtml(line);
    return { ok, html: html || '<span class="muted">(empty line)</span>' };
  });
  return { passed, total: lines.length, items };
}

function findAll(pattern, flags, text) {
  const matches = findMatches(pattern, flags.includes('g') ? flags : flags + 'g', text, MAX_MATCHES);
  return { count: matches.length, html: markMatches(text, matches), matches: matches.slice(0, 200) };
}

function replace(pattern, flags, text, replacement) {
  const re = buildRegex(pattern, flags, { global: flags.includes('g') });
  return { output: text.replace(re, replacement) };
}

self.onmessage = ({ data }) => {
  const { id, pattern, flags, mode, text, replacement } = data;
  try {
    let result;
    if (mode === 'find') result = findAll(pattern, flags, text);
    else if (mode === 'replace') result = replace(pattern, flags, text, replacement);
    else result = testLines(pattern, flags, text);
    self.postMessage({ id, mode, ...result });
  } catch (error) {
    self.postMessage({ id, mode, error: error.message });
  }
};

// Tell the page the modules are loaded, so its timeout only counts matching time.
self.postMessage({ ready: true });
