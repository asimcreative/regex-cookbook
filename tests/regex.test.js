import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  escapeDelimiter, usesDollarAnchor, jsLiteral, toPhpPattern, buildRegex, findMatches, markMatches,
  escapeHtml, jsSnippet, phpSnippet, phpString, recipeKind, filterRecipes, extractAll, replaceAll, checkRecipe,
  testLines,
} from '../js/regex.js';

test('escapeDelimiter escapes bare slashes only', () => {
  assert.equal(escapeDelimiter('a/b'), 'a\\/b');
  assert.equal(escapeDelimiter('a\\/b'), 'a\\/b');
  assert.equal(escapeDelimiter('a\\\\/b'), 'a\\\\\\/b');
  assert.equal(escapeDelimiter('[/]'), '[\\/]');
});

test('usesDollarAnchor ignores escaped and bracketed dollars', () => {
  assert.equal(usesDollarAnchor('^a$'), true);
  assert.equal(usesDollarAnchor('\\$[a-z]+'), false);
  assert.equal(usesDollarAnchor('[$]'), false);
  assert.equal(usesDollarAnchor('[]$]x'), false);
  assert.equal(usesDollarAnchor('(?:a|b$)'), true);
});

test('jsLiteral wraps the pattern in delimiters', () => {
  assert.equal(jsLiteral('^https?://', 'i'), '/^https?:\\/\\//i');
});

test('toPhpPattern maps flags, unicode escapes and the dollar anchor', () => {
  assert.equal(toPhpPattern('^\\d+$', ''), '/^\\d+$/D');
  assert.equal(toPhpPattern('^\\d+$', 'm'), '/^\\d+$/m');
  assert.equal(toPhpPattern('a/b', 'gi'), '/a\\/b/i');
  assert.equal(toPhpPattern('[\\u0600-\\u06FF]', 'u'), '/[\\x{0600}-\\x{06FF}]/u');
  assert.equal(toPhpPattern('\\u{1F600}', 'u'), '/\\x{1F600}/u');
  assert.equal(toPhpPattern('\\\\u0041', ''), '/\\\\u0041/', 'an escaped backslash before u stays');
  assert.equal(toPhpPattern('x', 'v'), '/x/u');
  assert.equal(toPhpPattern('x', 'sy'), '/x/s');
});

test('buildRegex adds or removes the global flag', () => {
  assert.equal(buildRegex('a', 'gi').flags, 'i');
  assert.equal(buildRegex('a', 'i', { global: true }).flags, 'gi');
});

test('findMatches returns positions and groups, and survives empty matches', () => {
  const found = findMatches('(\\d)(?<letter>[a-z])', '', '1a 2b');
  assert.deepEqual(found.map((m) => [m.index, m.text, m.groups[0], m.named.letter]), [[0, '1a', '1', 'a'], [3, '2b', '2', 'b']]);
  assert.equal(findMatches('x*', '', 'abc').length, 4);
  assert.equal(findMatches('', 'u', '\u{1F600}a').length, 3);
  // Without the u flag the pattern sees two code units, like String.prototype.matchAll.
  assert.equal(findMatches('', '', '\u{1F600}a').length, 4);
  assert.equal(findMatches('', '', '\u{1F600}a').length, [...'\u{1F600}a'.matchAll(/(?:)/g)].length);
  assert.equal(findMatches('a', '', 'aaaa', 2).length, 2);
});

test('markMatches escapes text and wraps matches', () => {
  const text = '<a> and <b>';
  assert.equal(markMatches(text, findMatches('<\\w>', '', text)), '<mark data-n="1">&lt;a&gt;</mark> and <mark data-n="2">&lt;b&gt;</mark>');
  assert.match(markMatches('ab', findMatches('x*', '', 'ab')), /empty-match/);
  assert.equal(escapeHtml(`"'&`), '&quot;&#39;&amp;');
});

const tester = { id: 't', pattern: '^\\d+$', flags: '', match: ['1'], noMatch: ['a'] };
const extractor = { id: 'e', pattern: '#(\\w+)', flags: '', match: [], noMatch: [], extract: { group: 1, cases: [] } };
const named = { id: 'n', pattern: '(?<k>[A-Z]+)=', flags: 'm', match: [], noMatch: [], extract: { group: 'k', cases: [] } };
const replacer = { id: 'r', pattern: '\\s+', flags: 'g', match: [], noMatch: [], replace: { with: ' ', cases: [] } };

test('recipeKind', () => {
  assert.equal(recipeKind(tester), 'test');
  assert.equal(recipeKind(extractor), 'extract');
  assert.equal(recipeKind(replacer), 'replace');
});

test('extractAll and replaceAll', () => {
  assert.deepEqual(extractAll(extractor, '#a b #c'), ['a', 'c']);
  assert.deepEqual(extractAll(named, 'A=1\nB=2'), ['A', 'B']);
  assert.equal(replaceAll(replacer, 'a   b \n c'), 'a b c');
  assert.equal(replaceAll({ ...replacer, flags: '' }, 'a  b  c'), 'a b  c');
});

test('checkRecipe reports failing cases', () => {
  assert.deepEqual(checkRecipe(tester), []);
  assert.deepEqual(checkRecipe({ ...tester, match: ['x'] }), ['should match: "x"']);
  assert.deepEqual(checkRecipe({ ...extractor, extract: { group: 1, cases: [{ input: '#a', output: ['b'] }] } }), ['extract "#a": got ["a"], want ["b"]']);
});

test('snippets', () => {
  assert.equal(jsSnippet(tester), 'const ok = /^\\d+$/.test(input);');
  assert.equal(phpSnippet(tester), "$ok = preg_match('/^\\d+$/D', $input) === 1;");
  assert.equal(jsSnippet(extractor), 'const found = [...input.matchAll(/#(\\w+)/g)].map((m) => m[1]);');
  assert.equal(phpSnippet(named), "preg_match_all('/(?<k>[A-Z]+)=/m', $input, $m);\n$found = $m['k'];");
  assert.equal(jsSnippet(named), 'const found = [...input.matchAll(/(?<k>[A-Z]+)=/mg)].map((m) => m.groups.k);');
  assert.equal(jsSnippet(replacer), "const output = input.replace(/\\s+/g, ' ');");
  assert.equal(phpSnippet(replacer), "$output = preg_replace('/\\s+/', ' ', $input);");
  assert.equal(phpSnippet({ ...replacer, flags: '' }), "$output = preg_replace('/\\s+/', ' ', $input, 1);");
});

test('phpString only doubles backslashes where PHP needs it', () => {
  assert.equal(phpString('/^\\d+$/'), "'/^\\d+$/'");
  assert.equal(phpString('a\\\\b'), "'a\\\\\\b'");
  assert.equal(phpString("it's"), "'it\\'s'");
  assert.equal(phpString('end\\'), "'end\\\\'");
});

test('filterRecipes searches title, summary, tags and category', () => {
  const list = [
    { id: 'pk-cnic', title: 'CNIC', summary: 'NADRA id', category: 'pakistan', tags: ['id card'] },
    { id: 'email', title: 'Email address', summary: 'Check email', category: 'validation' },
  ];
  assert.deepEqual(filterRecipes(list, 'nadra').map((r) => r.id), ['pk-cnic']);
  assert.deepEqual(filterRecipes(list, 'ID CARD').map((r) => r.id), ['pk-cnic']);
  assert.deepEqual(filterRecipes(list, '', 'validation').map((r) => r.id), ['email']);
  assert.equal(filterRecipes(list, '').length, 2);
  assert.equal(filterRecipes(list, 'email nadra').length, 0);
});

test('testLines checks every line on its own, even with the sticky flag', () => {
  const r = testLines('a', 'y', 'abc\nabc\nabc\nxyz');
  assert.deepEqual(r.items.map((i) => i.ok), [true, true, true, false]);
  assert.equal(r.passed, 3);
  assert.equal(r.total, 4);
  assert.equal(testLines('\\d+', '', '12\nab', 1).total, 1, 'stops at maxLines');
  assert.equal(testLines('x', '', 'a<b').items[0].html, 'a&lt;b');
});
