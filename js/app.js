import { recipes, categories } from './recipes.js';
import { escapeHtml, jsLiteral, toPhpPattern, jsSnippet, phpSnippet, recipeKind, filterRecipes, usesDollarAnchor } from './regex.js';

const $ = (selector) => document.querySelector(selector);
const el = {
  pattern: $('#pattern'),
  flags: $('#flags'),
  subject: $('#subject'),
  replacement: $('#replacement'),
  replaceRow: $('#replace-row'),
  status: $('#tester-status'),
  result: $('#tester-result'),
  phpPattern: $('#php-pattern'),
  source: $('#tester-source'),
  search: $('#search'),
  chips: $('#chips'),
  list: $('#recipe-list'),
  listStatus: $('#status'),
};

const TIMEOUT_MS = 1000;
const byId = new Map(recipes.map((r) => [r.id, r]));
const state = { query: '', category: null };

/* Live tester ---------------------------------------------------------- */

let worker;
let workerReady = false;
let pending = null;
let requestId = 0;

function startWorker() {
  workerReady = false;
  worker = new Worker(new URL('./tester-worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = ({ data }) => {
    if (data.ready) {
      workerReady = true;
      if (pending && !pending.timer) pending.timer = setTimeout(onTimeout, TIMEOUT_MS);
      return;
    }
    if (!pending || data.id !== pending.id) return;
    clearTimeout(pending.timer);
    pending = null;
    showResult(data);
  };
}

const mode = () => document.querySelector('input[name="mode"]:checked').value;

function cleanFlags(value) {
  return [...new Set(value.replace(/[^dgimsuvy]/g, ''))].join('');
}

function runTester() {
  const flags = cleanFlags(el.flags.value);
  const pattern = el.pattern.value;
  el.phpPattern.textContent = pattern ? toPhpPattern(pattern, flags) : '';

  if (!pattern) {
    el.status.textContent = 'Type a pattern to start.';
    el.status.classList.remove('error');
    el.result.innerHTML = '';
    return;
  }

  try {
    new RegExp(pattern, flags);
  } catch (error) {
    el.status.textContent = error.message.replace(/^Invalid regular expression: /, 'Invalid pattern: ');
    el.status.classList.add('error');
    el.result.innerHTML = '';
    return;
  }

  if (pending) {
    clearTimeout(pending.timer);
    // The worker is still busy with an older pattern: replace it.
    worker.terminate();
    startWorker();
  }
  const id = ++requestId;
  // The clock only starts once the worker has loaded, so a slow first load
  // is never mistaken for a slow pattern.
  pending = { id, timer: workerReady ? setTimeout(onTimeout, TIMEOUT_MS) : null };
  worker.postMessage({ id, pattern, flags, mode: mode(), text: el.subject.value, replacement: el.replacement.value });
}

function onTimeout() {
  worker.terminate();
  startWorker();
  pending = null;
  el.status.textContent = `Stopped after ${TIMEOUT_MS / 1000} second: the pattern is too slow on this text (catastrophic backtracking?).`;
  el.status.classList.add('error');
  el.result.innerHTML = '';
}

function showResult(data) {
  el.status.classList.toggle('error', Boolean(data.error));
  if (data.error) {
    el.status.textContent = data.error;
    el.result.innerHTML = '';
    return;
  }
  if (data.mode === 'lines') {
    el.status.textContent = `${data.passed} of ${data.total} line${data.total === 1 ? '' : 's'} match`;
    el.result.innerHTML = `<ul class="line-list">${data.items
      .map((item) => `<li class="${item.ok ? 'ok' : 'bad'}"><span class="sign" aria-hidden="true">${item.ok ? '✓' : '✗'}</span><span class="visually-hidden">${item.ok ? 'Matches: ' : 'No match: '}</span><span>${item.html}</span></li>`)
      .join('')}</ul>`;
  } else if (data.mode === 'find') {
    el.status.textContent = `${data.count} match${data.count === 1 ? '' : 'es'}`;
    el.result.innerHTML = `<pre>${data.html}</pre>${data.count ? `<ol class="match-list">${data.matches.map(renderMatch).join('')}</ol>` : ''}`;
  } else {
    el.status.textContent = 'Result';
    el.result.innerHTML = `<pre>${escapeHtml(data.output)}</pre>`;
  }
}

// One found match with its capture groups, named groups by name.
function renderMatch(m) {
  const names = m.named ? Object.keys(m.named) : [];
  const groups = m.groups
    .map((g, i) => {
      const label = names[i] ?? '$' + (i + 1);
      const value = g === undefined ? '<span class="muted">(not matched)</span>' : escapeHtml(g);
      return `<dt>${escapeHtml(label)}</dt><dd>${value}</dd>`;
    })
    .join('');
  return `<li><span class="muted">at ${m.index}:</span> <code>${escapeHtml(m.text)}</code>${groups ? `<dl>${groups}</dl>` : ''}</li>`;
}

function setMode(value) {
  document.querySelector(`input[name="mode"][value="${value}"]`).checked = true;
  el.replaceRow.hidden = value !== 'replace';
}

// Sample text for the tester. Patterns anchored to the whole string (^...$
// without the m flag) only make sense on one sample at a time.
function samples(recipe, cases) {
  const anchored = !recipe.flags.includes('m') && (recipe.pattern.startsWith('^') || usesDollarAnchor(recipe.pattern));
  return (anchored ? cases.slice(0, 1) : cases).map((c) => c.input).join('\n');
}

function loadRecipe(recipe) {
  el.pattern.value = recipe.pattern;
  const kind = recipeKind(recipe);
  if (kind === 'replace') {
    el.flags.value = recipe.flags;
    el.replacement.value = recipe.replace.with;
    el.subject.value = samples(recipe, recipe.replace.cases);
    setMode('replace');
  } else if (kind === 'extract') {
    el.flags.value = recipe.flags.includes('g') ? recipe.flags : recipe.flags + 'g';
    el.subject.value = samples(recipe, recipe.extract.cases);
    setMode('find');
  } else {
    el.flags.value = recipe.flags;
    el.subject.value = [...recipe.match, ...recipe.noMatch].join('\n');
    setMode('lines');
  }
  el.source.textContent = `Loaded: ${recipe.title}. Edit anything to experiment.`;
  runTester();
  document.getElementById('tester').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  el.pattern.focus({ preventScroll: true });
}

// A link that reopens the tester with the same pattern, flags, mode and text.
function shareUrl() {
  const params = new URLSearchParams({ p: el.pattern.value, f: cleanFlags(el.flags.value), m: mode(), t: el.subject.value });
  if (mode() === 'replace') params.set('r', el.replacement.value);
  return `${location.origin}${location.pathname}?${params}#tester`;
}

function loadFromUrl(params) {
  el.pattern.value = params.get('p');
  el.flags.value = params.get('f') ?? '';
  el.subject.value = params.get('t') ?? '';
  el.replacement.value = params.get('r') ?? '';
  const m = params.get('m');
  setMode(['lines', 'find', 'replace'].includes(m) ? m : 'lines');
  el.source.textContent = 'Loaded from a shared link.';
}

/* Recipe list ----------------------------------------------------------- */

const visible = (s) => escapeHtml(s)
  .replace(/\n/g, '<span class="muted">↵</span>')
  .replace(/\t/g, '<span class="muted">⇥</span>')
  .replace(/[\x00-\x1F\x7F]/g, (ch) => `<span class="muted">\\x${ch.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')}</span>`) || '<span class="muted">(empty)</span>';

function renderCases(recipe) {
  const yes = recipe.match.map((s) => `<li class="yes" title="matches">${visible(s)}</li>`).join('');
  const no = recipe.noMatch.map((s) => `<li class="no" title="does not match">${visible(s)}</li>`).join('');
  let io = '';
  if (recipe.extract) {
    const c = recipe.extract.cases[0];
    io = `<p class="case-label">Finds</p><div class="io"><div>${visible(c.input)}</div><div class="arrow">→ ${escapeHtml(JSON.stringify(c.output))}</div></div>`;
  } else if (recipe.replace) {
    const c = recipe.replace.cases[0];
    io = `<p class="case-label">Replaces with <code>${escapeHtml(recipe.replace.with) || '(nothing)'}</code></p><div class="io"><div>${visible(c.input)}</div><div class="arrow">→</div><div>${visible(c.output)}</div></div>`;
  }
  return `<div><p class="case-label">Matches</p><ul class="cases">${yes}</ul></div>
    <div><p class="case-label">Rejects</p><ul class="cases">${no}</ul></div>${io}`;
}

function renderCard(recipe) {
  const cat = categories.find((c) => c.id === recipe.category);
  const literal = jsLiteral(recipe.pattern, recipe.flags);
  const php = toPhpPattern(recipe.pattern, recipe.flags);
  const notes = recipe.notes?.length
    ? `<ul class="notes">${recipe.notes.map((n) => `<li>${formatNote(n)}</li>`).join('')}</ul>`
    : '';
  return `<article class="card" id="r-${recipe.id}" aria-labelledby="h-${recipe.id}">
    <div class="card-head">
      <h3 id="h-${recipe.id}"><a href="#r-${recipe.id}">${escapeHtml(recipe.title)}</a></h3>
      <span class="tag">${escapeHtml(cat.name)}</span>
    </div>
    <p class="summary">${formatNote(recipe.summary)}</p>
    <pre class="pattern"><code>${escapeHtml(literal)}</code></pre>
    <div class="actions">
      <button type="button" class="btn primary" data-try="${recipe.id}">Try it</button>
      <button type="button" class="copy" data-copy="${escapeHtml(literal)}">Copy JS</button>
      <button type="button" class="copy" data-copy="${escapeHtml(php)}">Copy PHP</button>
    </div>
    ${renderCases(recipe)}
    ${notes}
    <details>
      <summary>Code for JavaScript and PHP</summary>
      <p class="snippet-label">JavaScript</p>
      <pre><code>${escapeHtml(jsSnippet(recipe))}</code></pre>
      <p class="snippet-label">PHP</p>
      <pre><code>${escapeHtml(phpSnippet(recipe))}</code></pre>
    </details>
  </article>`;
}

function formatNote(text) {
  return String(text)
    .split(/(`[^`]+`)/g)
    .map((part) => (part.length > 2 && part.startsWith('`') && part.endsWith('`') ? `<code>${escapeHtml(part.slice(1, -1))}</code>` : escapeHtml(part)))
    .join('');
}

function renderChips(counts, total) {
  const chip = (id, label, count) => `<button type="button" class="chip" data-cat="${id ?? ''}" aria-pressed="${state.category === id}">${escapeHtml(label)} <span class="chip-count">${count}</span></button>`;
  el.chips.innerHTML = chip(null, 'All', total) + categories.map((c) => chip(c.id, c.name, counts[c.id] ?? 0)).join('');
}

function renderList() {
  const matching = filterRecipes(recipes, state.query);
  const counts = {};
  for (const r of matching) counts[r.category] = (counts[r.category] ?? 0) + 1;
  renderChips(counts, matching.length);
  const shown = state.category ? matching.filter((r) => r.category === state.category) : matching;
  el.list.innerHTML = shown.length
    ? shown.map(renderCard).join('')
    : `<p class="empty">No recipe matches <strong>${escapeHtml(state.query)}</strong>. Try a broader word such as <em>date</em> or <em>log</em>.</p>`;
  el.listStatus.textContent = shown.length === recipes.length
    ? `${recipes.length} recipes, each tested in JavaScript and PHP`
    : `${shown.length} of ${recipes.length} recipes`;
}

async function copy(button) {
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
  } catch {
    const area = document.createElement('textarea');
    area.value = button.dataset.copy;
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  const label = button.textContent;
  button.textContent = 'Copied';
  button.classList.add('copied');
  setTimeout(() => {
    button.textContent = label;
    button.classList.remove('copied');
  }, 1300);
}

/* Wiring ---------------------------------------------------------------- */

function setupTheme() {
  const button = $('#theme-toggle');
  const sync = () => button.setAttribute('aria-label', document.documentElement.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('regex-cookbook-theme', next);
    } catch {}
    sync();
  });
  sync();
}

function setup() {
  setupTheme();
  startWorker();

  let timer;
  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(runTester, 120);
  };
  for (const input of [el.pattern, el.flags, el.subject, el.replacement]) input.addEventListener('input', schedule);
  document.querySelectorAll('input[name="mode"]').forEach((radio) => radio.addEventListener('change', () => {
    setMode(mode());
    runTester();
  }));
  $('#share-tester').addEventListener('click', (event) => {
    event.currentTarget.dataset.copy = shareUrl();
    copy(event.currentTarget);
  });
  $('#copy-php-pattern').addEventListener('click', (event) => {
    event.currentTarget.dataset.copy = el.phpPattern.textContent;
    copy(event.currentTarget);
  });

  el.search.addEventListener('input', () => {
    state.query = el.search.value;
    renderList();
  });
  el.chips.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip) return;
    const id = chip.dataset.cat || null;
    state.category = state.category === id ? null : id;
    renderList();
  });
  el.list.addEventListener('click', (event) => {
    const tryButton = event.target.closest('[data-try]');
    if (tryButton) return loadRecipe(byId.get(tryButton.dataset.try));
    const copyButton = event.target.closest('.copy');
    if (copyButton) copy(copyButton);
  });

  renderList();
  const params = new URLSearchParams(location.search);
  if (params.has('p')) loadFromUrl(params);
  runTester();

  const fromUrl = byId.get(params.get('try') ?? '');
  if (fromUrl) loadRecipe(fromUrl);
  else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

setup();
