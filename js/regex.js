// Regex helpers shared by the page, the tester worker, the Markdown builder
// and the tests. Pure functions only: no DOM access.

const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
}

// Escape every "/" that is not already escaped, so a pattern can sit
// between "/" delimiters in a JavaScript literal or a PHP preg pattern.
export function escapeDelimiter(pattern) {
  let out = '';
  for (let i = 0; i < pattern.length; i++) {
    const ch = pattern[i];
    if (ch === '\\') {
      out += ch + (pattern[i + 1] ?? '');
      i++;
    } else {
      out += ch === '/' ? '\\/' : ch;
    }
  }
  return out;
}

// True when the pattern uses "$" as an anchor (outside a character class).
export function usesDollarAnchor(pattern) {
  let inClass = false;
  for (let i = 0; i < pattern.length; i++) {
    const ch = pattern[i];
    if (ch === '\\') {
      i++;
    } else if (inClass) {
      if (ch === ']') inClass = false;
    } else if (ch === '[') {
      inClass = true;
      if (pattern[i + 1] === ']') i++;
    } else if (ch === '$') {
      return true;
    }
  }
  return false;
}

export function jsLiteral(pattern, flags = '') {
  return `/${escapeDelimiter(pattern)}/${flags}`;
}

/**
 * Convert a JavaScript pattern to a PHP preg pattern with the same meaning.
 * - "/" is escaped for the delimiter.
 * - \uXXXX and \u{XXXXX} become PCRE's \x{...}.
 * - i, m, s and u carry over; v becomes u; g, y and d have no modifier
 *   (preg_match_all and preg_replace are global already).
 * - D is added when "$" is an anchor and m is off. Without it PCRE's "$"
 *   also matches before a trailing newline, so "abc\n" would pass a
 *   ^...$ check that fails in JavaScript.
 */
export function toPhpPattern(pattern, flags = '') {
  const body = escapeDelimiter(pattern)
    .replace(/(?<!\\)((?:\\\\)*)\\u\{([0-9A-Fa-f]{1,6})\}/g, '$1\\x{$2}')
    .replace(/(?<!\\)((?:\\\\)*)\\u([0-9A-Fa-f]{4})/g, '$1\\x{$2}');
  let modifiers = '';
  for (const f of ['i', 'm', 's']) if (flags.includes(f)) modifiers += f;
  if (flags.includes('u') || flags.includes('v')) modifiers += 'u';
  if (!flags.includes('m') && usesDollarAnchor(pattern)) modifiers += 'D';
  return `/${body}/${modifiers}`;
}

export function buildRegex(pattern, flags = '', { global = false } = {}) {
  let f = flags.replace(/g/g, '');
  if (global) f += 'g';
  return new RegExp(pattern, f);
}

// Value of a capture group by number or name (null when it did not take part).
function groupValue(match, group) {
  if (group === undefined || group === 0) return match[0];
  if (typeof group === 'string') return match.groups?.[group] ?? null;
  return match[group] ?? null;
}

export function extractAll(recipe, input) {
  const re = buildRegex(recipe.pattern, recipe.flags, { global: true });
  return [...input.matchAll(re)].map((m) => groupValue(m, recipe.extract.group));
}

export function replaceAll(recipe, input) {
  const re = buildRegex(recipe.pattern, recipe.flags, { global: (recipe.flags ?? '').includes('g') });
  return input.replace(re, recipe.replace.with);
}

/**
 * Run every test case of a recipe in JavaScript.
 * Returns a list of human readable failures (empty when all pass).
 */
export function checkRecipe(recipe) {
  const failures = [];
  const re = buildRegex(recipe.pattern, recipe.flags);
  for (const s of recipe.match) if (!re.test(s)) failures.push(`should match: ${JSON.stringify(s)}`);
  for (const s of recipe.noMatch) if (re.test(s)) failures.push(`should not match: ${JSON.stringify(s)}`);
  for (const c of recipe.extract?.cases ?? []) {
    const got = extractAll(recipe, c.input);
    if (JSON.stringify(got) !== JSON.stringify(c.output)) {
      failures.push(`extract ${JSON.stringify(c.input)}: got ${JSON.stringify(got)}, want ${JSON.stringify(c.output)}`);
    }
  }
  for (const c of recipe.replace?.cases ?? []) {
    const got = replaceAll(recipe, c.input);
    if (got !== c.output) failures.push(`replace ${JSON.stringify(c.input)}: got ${JSON.stringify(got)}, want ${JSON.stringify(c.output)}`);
  }
  return failures;
}

// What a recipe is for: checking a whole value, pulling values out of text,
// or rewriting text.
export function recipeKind(recipe) {
  if (recipe.replace) return 'replace';
  if (recipe.extract) return 'extract';
  return 'test';
}

// A PHP single-quoted string literal. Only a backslash before another
// backslash, a quote or the closing quote needs doubling, so patterns stay
// readable: '/^\d+$/D' rather than '/^\\d+$/D'.
export function phpString(s) {
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const next = s[i + 1];
    if (ch === '\\' && (next === '\\' || next === "'" || next === undefined)) out += '\\\\';
    else if (ch === "'") out += "\\'";
    else out += ch;
  }
  return `'${out}'`;
}

const jsString = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

export function jsSnippet(recipe) {
  const flags = recipe.flags ?? '';
  const kind = recipeKind(recipe);
  if (kind === 'replace') {
    return `const output = input.replace(${jsLiteral(recipe.pattern, flags)}, ${jsString(recipe.replace.with)});`;
  }
  if (kind === 'extract') {
    const g = flags.includes('g') ? flags : flags + 'g';
    const group = recipe.extract.group;
    const pick = group === undefined ? 'm[0]' : typeof group === 'string' ? `m.groups.${group}` : `m[${group}]`;
    return `const found = [...input.matchAll(${jsLiteral(recipe.pattern, g)})].map((m) => ${pick});`;
  }
  return `const ok = ${jsLiteral(recipe.pattern, flags)}.test(input);`;
}

export function phpSnippet(recipe) {
  const flags = recipe.flags ?? '';
  const pattern = phpString(toPhpPattern(recipe.pattern, flags));
  const kind = recipeKind(recipe);
  if (kind === 'replace') {
    const limit = flags.includes('g') ? '' : ', 1';
    return `$output = preg_replace(${pattern}, ${phpString(recipe.replace.with)}, $input${limit});`;
  }
  if (kind === 'extract') {
    const group = recipe.extract.group ?? 0;
    const key = typeof group === 'string' ? phpString(group) : group;
    return `preg_match_all(${pattern}, $input, $m);\n$found = $m[${key}];`;
  }
  return `$ok = preg_match(${pattern}, $input) === 1;`;
}

/**
 * Find matches for the live tester. Stops after `limit` matches and steps
 * over empty matches so a pattern such as `a*` cannot loop forever.
 */
export function findMatches(pattern, flags, text, limit = 1000) {
  const re = buildRegex(pattern, flags, { global: true });
  const out = [];
  const unicode = re.unicode || re.unicodeSets;
  let m;
  while ((m = re.exec(text)) !== null && out.length < limit) {
    out.push({ index: m.index, text: m[0], groups: m.slice(1), named: m.groups ? { ...m.groups } : null });
    // Like String.prototype.matchAll: only a unicode-mode pattern steps over a whole surrogate pair.
    if (m[0] === '') re.lastIndex += unicode && text.codePointAt(re.lastIndex) > 0xffff ? 2 : 1;
    if (re.lastIndex > text.length) break;
  }
  return out;
}

/**
 * Test each line of `text` on its own, for the live tester's "test" mode.
 * lastIndex is reset for every line: with the y (sticky) flag it would
 * otherwise carry over from the previous line's match.
 */
export function testLines(pattern, flags, text, maxLines = 500) {
  const re = buildRegex(pattern, flags);
  const lines = text.split(/\r?\n/).slice(0, maxLines);
  let passed = 0;
  const items = lines.map((line) => {
    re.lastIndex = 0;
    const m = re.exec(line);
    const ok = m !== null;
    if (ok) passed++;
    const html = ok ? markMatches(line, [{ index: m.index, text: m[0] }]) : escapeHtml(line);
    return { ok, html: html || '<span class="muted">(empty line)</span>' };
  });
  return { passed, total: lines.length, items };
}

// Escape text and wrap the given matches in <mark>.
export function markMatches(text, matches) {
  let html = '';
  let cursor = 0;
  matches.forEach((m, i) => {
    if (m.index < cursor) return;
    html += escapeHtml(text.slice(cursor, m.index));
    html += m.text === ''
      ? '<mark class="empty-match" aria-label="empty match"></mark>'
      : `<mark data-n="${i + 1}">${escapeHtml(m.text)}</mark>`;
    cursor = m.index + m.text.length;
  });
  return html + escapeHtml(text.slice(cursor));
}

export function normalize(value) {
  return String(value ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// Simple AND search over title, summary, tags and id.
export function filterRecipes(recipes, query, category = null) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return recipes.filter((r) => {
    if (category && r.category !== category) return false;
    if (!terms.length) return true;
    const hay = normalize([r.id, r.title, r.summary, ...(r.tags ?? [])].join(' '));
    return terms.every((t) => hay.includes(t));
  });
}
